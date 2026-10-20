import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const cloudUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const cloudKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (Boolean(cloudUrl) !== Boolean(cloudKey)) {
  throw new Error("Isi kedua variabel Supabase, atau kosongkan keduanya untuk mode lokal.");
}
if (cloudKey) {
  let role = "";
  try { role = JSON.parse(Buffer.from(cloudKey.split(".")[1] ?? "", "base64url").toString()).role ?? ""; } catch {}
  if (cloudKey.startsWith("sb_secret_") || role === "service_role") {
    throw new Error("Jangan memakai secret/service-role key pada NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
  }
  const parsed = new URL(cloudUrl!);
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsed.hostname))) {
    throw new Error("Supabase URL harus HTTPS, kecuali server pengembangan lokal.");
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1", ...Object.values(networkInterfaces()).flatMap(addresses => (addresses ?? []).filter(address => address.family === "IPv4").map(address => address.address))],
};

export default nextConfig;
