$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$destination = Join-Path $root 'backups'
New-Item -ItemType Directory -Force -Path $destination | Out-Null
$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$archive = Join-Path $destination "LearnJapanese-source-$timestamp.zip"
$names = @('src', 'public', 'docs', 'docsforevaluateUI+Icon+Features', 'scripts', 'tests', 'supabase', '.agents', '.github', 'AGENTS.md', 'DESIGN.md', 'HANDOFF.md', 'README.md', 'package.json', 'package-lock.json', 'tsconfig.json', 'next-env.d.ts', 'next.config.ts', 'playwright.config.ts', 'playwright.production.config.ts', 'vercel.json', '.env.example', '.gitignore', '.vercelignore')
$files = $names | ForEach-Object { Join-Path $root $_ } | Where-Object { Test-Path -LiteralPath $_ }
$tarCommand = Get-Command tar.exe -ErrorAction SilentlyContinue
if ($tarCommand) {
  $relativeNames = $names | Where-Object { Test-Path -LiteralPath (Join-Path $root $_) }
  & $tarCommand.Source -a -c -f $archive -C $root -- @relativeNames
  if ($LASTEXITCODE -ne 0) { throw 'Pembuatan ZIP source gagal.' }
} else {
  Compress-Archive -LiteralPath $files -DestinationPath $archive -CompressionLevel Optimal
}
Write-Output "Source backup: $archive"
Write-Output 'Tidak termasuk .env.local, kredensial, node_modules, build, atau progres IndexedDB browser. Unduh cadangan progres melalui Pengaturan secara terpisah.'
