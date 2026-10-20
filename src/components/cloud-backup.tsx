"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase-client";
import { parseLearningBackup } from "@/lib/backup";
import { useLearning } from "./learning-store";

type RemoteBackup = { revision: number; updated_at: string };

export function CloudBackup() {
  const { state, update, notify } = useLearning();
  const [client] = useState(getSupabaseClient);
  const [user, setUser] = useState<User | null>(null);
  const [remote, setRemote] = useState<RemoteBackup | null>(null);
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(Boolean(client));
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!client) return;
    let mounted = true;
    client.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      setUser(data.session?.user ?? null);
      setChecking(false);
      if (error) setMessage("Sesi akun tidak dapat dibaca. Coba masuk kembali.");
    }).catch(() => { if (mounted) { setChecking(false); setMessage("Koneksi akun gagal. Progres lokal tetap tersedia."); } });
    const { data } = client.auth.onAuthStateChange((_, session) => {
      if (!mounted) return;
      setUser(session?.user ?? null);
      setChecking(false);
    });
    return () => { mounted = false; data.subscription.unsubscribe(); };
  }, [client]);

  useEffect(() => {
    setRemote(null);
    if (!client || !user) return;
    let mounted = true;
    client.from("learning_backups").select("revision,updated_at").eq("user_id", user.id).abortSignal(AbortSignal.timeout(15000)).maybeSingle()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) setMessage("Info cadangan belum dapat dibaca. Periksa koneksi, migrasi SQL, dan izin RLS.");
        else setRemote(data ?? { revision: 0, updated_at: "" });
      });
    return () => { mounted = false; };
  }, [client, user?.id]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    setMessage("");
    try {
      const { error } = await client.auth.signInWithPassword({ email: String(values.get("email")).trim(), password: String(values.get("password")) });
      if (error) setMessage("Login gagal. Periksa email, kata sandi, dan konfigurasi Auth.");
      else form.reset();
    } catch { setMessage("Tidak dapat terhubung. Progres lokal tidak berubah."); }
    finally { setBusy(false); }
  }

  async function saveCloud() {
    if (!client || !user || !remote || busy || !window.confirm(`Simpan seluruh progres lokal ke akun ${user.email}? Cadangan akun sebelumnya akan diganti. Ini mengirim kosakata dan tinta latihan ke proyek Supabase milikmu.`)) return;
    setBusy(true);
    setMessage("");
    try {
      const payload = parseLearningBackup(JSON.stringify(state));
      const { data, error } = await client.rpc("save_learning_backup", { payload, expected_revision: remote.revision }).abortSignal(AbortSignal.timeout(15000));
      if (error) throw new Error(error.code === "40001" ? "Cadangan berubah di perangkat lain. Tutup lalu buka Pengaturan dan muat cadangan akun sebelum menyimpan lagi." : "Belum tersimpan ke akun. Periksa koneksi, migrasi SQL, dan sesi login.");
      if (!Number.isInteger(data) || data < 1) throw new Error("Server tidak mengonfirmasi penyimpanan. Progres lokal tetap aman.");
      setRemote({ revision: data, updated_at: new Date().toISOString() });
      setMessage("Cadangan akun berhasil disimpan. Perubahan berikutnya perlu disimpan ke akun lagi.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Penyimpanan akun gagal."); }
    finally { setBusy(false); }
  }

  async function loadCloud() {
    if (!client || !user || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await client.from("learning_backups").select("state,revision,updated_at").eq("user_id", user.id).abortSignal(AbortSignal.timeout(15000)).maybeSingle();
      if (error) throw new Error("Cadangan akun belum dapat dimuat. Data lokal tidak berubah.");
      if (!data) { setRemote({ revision: 0, updated_at: "" }); setMessage("Belum ada cadangan pada akun ini."); return; }
      const restored = parseLearningBackup(JSON.stringify(data.state));
      if (!window.confirm(`Ganti progres lokal dengan ${restored.activities.length} aktivitas dan ${restored.writing.length} latihan dari akun ${user.email}? Unduh cadangan lokal dahulu. Data tidak digabung.`)) return;
      if (await update(() => restored)) {
        setRemote({ revision: data.revision, updated_at: data.updated_at });
        setMessage("Cadangan akun berhasil dimuat ke browser ini.");
        notify("Progres akun sudah disimpan di perangkat ini.");
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Pemulihan akun gagal."); }
    finally { setBusy(false); }
  }

  async function logout() {
    if (!client || busy) return;
    setBusy(true);
    try {
      const { error } = await client.auth.signOut();
      setMessage(error ? "Belum berhasil keluar. Coba lagi." : "Sudah keluar. Progres lokal tidak dihapus dari perangkat ini.");
    } catch { setMessage("Belum berhasil keluar. Periksa koneksi lalu coba lagi."); }
    finally { setBusy(false); }
  }

  if (!client) return <section className="settings-section"><h3>Akun & cadangan cloud</h3><p>Supabase belum dikonfigurasi. Aplikasi tetap bisa dipakai dan di-deploy ke Vercel dengan penyimpanan lokal. Panduan tersedia di <code>docs/DEPLOYMENT.md</code>.</p></section>;

  return <section className="settings-section cloud-backup"><h3>Akun & cadangan cloud</h3>
    <p>Cadangan akun tahap pertama bersifat manual, bukan sinkron otomatis/realtime. Di perangkat pertama simpan ke akun; di perangkat kedua masuk ke akun yang sama, lalu muat cadangan. Perubahan lokal tidak langsung dikirim.</p>
    {checking ? <p role="status">Memeriksa sesi akun…</p> : user ? <>
      <p>Masuk sebagai <strong>{user.email}</strong><br />{remote ? remote.revision ? `Cadangan revisi ${remote.revision} · ${new Date(remote.updated_at).toLocaleString("id-ID")}` : "Belum ada cadangan akun." : "Memeriksa cadangan. Jika gagal, tutup lalu buka Pengaturan untuk mencoba lagi."}</p>
      <div className="cloud-actions"><button className="secondary-button" disabled={busy || !remote} onClick={saveCloud}>Simpan progres ke akun</button><button className="secondary-button" disabled={busy} onClick={loadCloud}>Muat progres dari akun</button><button className="text-button" disabled={busy} onClick={logout}>Keluar akun</button></div>
      <p>Keluar akun tidak menghapus progres lokal. Gunakan perangkat pribadi dan keluar setelah selesai.</p>
    </> : <form onSubmit={login}>
      <label>Email akun<input type="email" name="email" autoComplete="username" required maxLength={254} /></label>
      <label>Kata sandi<input type="password" name="password" autoComplete="current-password" required maxLength={200} /></label>
      <button className="secondary-button" type="submit" disabled={busy}>{busy ? "Menghubungkan…" : "Masuk akun"}</button>
      <p>Akun pribadi dibuat dari dashboard Supabase. Pendaftaran publik tidak disediakan aplikasi ini.</p>
    </form>}
    {message && <p role="status">{message}</p>}
  </section>;
}
