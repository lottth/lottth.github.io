# Builds the latest N Lao Development Lottery (หวยลาวพัฒนา) draws from lotto.teenee.com (verified draws only).
# Output: JSON array, newest first: {date, six, last4, last3, last2}
# Prints: NO_UPDATE latest=... | UPDATED latest=... oldest=... count=N file=...
param(
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$KnownLatest = '',
  [int]$Count = 100
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Get-Page([int]$page) {
  $u = 'https://lotto.teenee.com/lao/history.php' + $(if ($page -gt 1) { "?page=$page" } else { '' })
  for ($t = 0; $t -lt 3; $t++) {
    try { return (Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 30).Content } catch { Start-Sleep -Seconds 2 }
  }
  throw "teenee request failed 3 times: $u"
}

$rx = '<a href="/lao/history\.php\?date=(\d{4}-\d{2}-\d{2})">[^<]*</a></td>\s*<td><strong>(\d{6})</strong></td>'
$found = [ordered]@{}
for ($p = 1; $p -le 30 -and $found.Count -lt $Count; $p++) {
  $c = Get-Page $p
  $ms = [regex]::Matches($c, $rx)
  if ($ms.Count -eq 0) { break }
  foreach ($m in $ms) {
    $d = $m.Groups[1].Value; $six = $m.Groups[2].Value
    if (-not $found.Contains($d)) {
      $found[$d] = [pscustomobject][ordered]@{ date = $d; six = $six; last4 = $six.Substring(2); last3 = $six.Substring(3); last2 = $six.Substring(4) }
    }
  }
  if ($p -eq 1) {
    $latest = @($found.Keys | Sort-Object -Descending)[0]
    if ($KnownLatest -and [string]::CompareOrdinal($latest, $KnownLatest) -le 0) { "NO_UPDATE latest=$latest"; exit 0 }
  }
  Start-Sleep -Milliseconds 300
}
$rows = @($found.Values | Sort-Object date -Descending | Select-Object -First $Count)
if ($rows.Count -lt $Count) { throw "Only $($rows.Count) draws found, expected $Count" }
$json = "[`n" + (($rows | ForEach-Object { $_ | ConvertTo-Json -Compress }) -join ",`n") + "`n]"
$dir = Split-Path -Parent $OutFile
if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
[IO.File]::WriteAllText($OutFile, $json, (New-Object Text.UTF8Encoding($false)))
"UPDATED latest=$($rows[0].date) oldest=$($rows[-1].date) count=$($rows.Count) file=$OutFile"
