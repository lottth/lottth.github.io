# Builds the latest N Hanoi (XSMB, Vietnam northern lottery) draws, as Thai players read them (หวยฮานอยปกติ).
# Source: the public daily dataset github.com/khiemdoan/vietnam-lottery-xsmb-analysis (data/xsmb.csv).
# Output: JSON array, newest first: {date, special, prize1, top4, top3, top2, bottom2}
#   special = Giải Đặc biệt (5 digits), prize1 = Giải Nhất (5 digits)
#   top4/top3/top2 = last 4/3/2 digits of special; bottom2 = last 2 digits of prize1
# Prints: NO_UPDATE latest=... | UPDATED latest=... oldest=... count=N file=...
param(
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$KnownLatest = '',
  [int]$Count = 100
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$u = 'https://raw.githubusercontent.com/khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb.csv'
$csv = $null
for ($t = 0; $t -lt 3 -and -not $csv; $t++) { try { $csv = (Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 60).Content } catch { Start-Sleep -Seconds 3 } }
if (-not $csv) { throw 'XSMB dataset download failed 3 times' }
$lines = @($csv -split "`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ -match '^\d{4}-\d{2}-\d{2},' })
$hdr = ($csv -split "`n")[0].Trim().Split(',')
$iS = [array]::IndexOf($hdr, 'special'); $i1 = [array]::IndexOf($hdr, 'prize1')
if ($iS -lt 0 -or $i1 -lt 0) { throw 'XSMB dataset columns changed' }
$last = $lines | Select-Object -Last ($Count + 5)
$rows = @()
foreach ($l in $last) {
  $f = $l.Split(',')
  $sp = ([int]$f[$iS]).ToString('00000'); $p1 = ([int]$f[$i1]).ToString('00000')
  $rows += [pscustomobject][ordered]@{ date = $f[0]; special = $sp; prize1 = $p1; top4 = $sp.Substring(1); top3 = $sp.Substring(2); top2 = $sp.Substring(3); bottom2 = $p1.Substring(3) }
}
$rows = @($rows | Sort-Object date -Descending | Select-Object -First $Count)
if ($rows.Count -lt $Count) { throw "Only $($rows.Count) draws found" }
if ($KnownLatest -and [string]::CompareOrdinal($rows[0].date, $KnownLatest) -le 0) { "NO_UPDATE latest=$($rows[0].date)"; exit 0 }
$json = "[`n" + (($rows | ForEach-Object { $_ | ConvertTo-Json -Compress }) -join ",`n") + "`n]"
$dir = Split-Path -Parent $OutFile
if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
[IO.File]::WriteAllText($OutFile, $json, (New-Object Text.UTF8Encoding($false)))
"UPDATED latest=$($rows[0].date) oldest=$($rows[-1].date) count=$($rows.Count) file=$OutFile"
