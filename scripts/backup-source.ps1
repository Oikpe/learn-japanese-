$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$destination = Join-Path $root 'backups'
New-Item -ItemType Directory -Force -Path $destination | Out-Null
$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$archive = Join-Path $destination "LearnJapanese-source-$timestamp.zip"
$names = @('src', 'public', 'docs', 'scripts', 'tests', 'supabase', '.github', 'AGENTS.md', 'DESIGN.md', 'HANDOFF.md', 'README.md', 'package.json', 'package-lock.json', 'tsconfig.json', 'next-env.d.ts', 'next.config.ts', 'playwright.config.ts', 'vercel.json', '.env.example', '.gitignore', '.vercelignore')
$files = $names | ForEach-Object { Join-Path $root $_ } | Where-Object { Test-Path -LiteralPath $_ }
Compress-Archive -LiteralPath $files -DestinationPath $archive -CompressionLevel Optimal
Write-Output "Source backup: $archive"
Write-Output 'Tidak termasuk .env.local, kredensial, node_modules, build, atau progres IndexedDB browser. Unduh cadangan progres melalui Pengaturan secara terpisah.'
