# Start the local dev server for dhaya200.github.io — silently.
# Usage:  powershell -ExecutionPolicy Bypass -File scripts\dev.ps1
# Then open http://localhost:4000
#
# Uses the repo's verified serve recipe (see CLAUDE.md): pinned jekyll/jekyll:4.2.2,
# --no-watch (Ruby 3.1 + --watch crashes on pathutil), webrick kept in the Gemfile.
# Edits don't auto-rebuild: re-run this script (or `docker restart dhaya-serve`) to refresh.

$ErrorActionPreference = 'SilentlyContinue'
$repo = Split-Path -Parent $PSScriptRoot   # repo root = parent of this scripts/ dir
$name = 'dhaya-serve'
$port = 4001                                # 4000 is used by the naren200 dev container

# 1. Ensure Docker engine is up (launched hidden, no dashboard / WSL console).
docker version --format '{{.Server.Version}}' *> $null
if (-not $?) {
  Write-Host 'Starting Docker (silent)...'
  Start-Process 'C:\Program Files\Docker\Docker\Docker Desktop.exe' -WindowStyle Hidden
  for ($i = 0; $i -lt 30; $i++) {
    docker version --format '{{.Server.Version}}' *> $null
    if ($?) { break }
    Start-Sleep -Seconds 5
  }
}
# Belt-and-suspenders: close the WSL debug console if .wslconfig ever regresses.
Get-Process -Name wslrelay -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle } | Stop-Process -Force

# 2. (Re)start a fresh detached serve container.
docker rm -f $name *> $null
docker run -d --name $name -p "${port}:4000" `
  -v "${repo}:/srv/jekyll" jekyll/jekyll:4.2.2 `
  jekyll serve --host 0.0.0.0 --no-watch *> $null

# 3. Poll until the site answers (first run installs gems + builds, ~30-60s).
Write-Host 'Building + serving...'
$ready = $false
for ($i = 0; $i -lt 40; $i++) {
  try {
    $r = Invoke-WebRequest -Uri "http://localhost:$port" -UseBasicParsing -TimeoutSec 3
    if ($r.StatusCode -eq 200) { $ready = $true; break }
  } catch {}
  Start-Sleep -Seconds 3
}

Write-Host ''
if ($ready) {
  Write-Host "Dev server up.  ->  http://localhost:$port"
} else {
  Write-Host 'Not ready yet. Check logs:  docker logs --tail 30 dhaya-serve'
}
Write-Host 'Stop with:  docker rm -f dhaya-serve'
