# Builds the latest N BAAC savings lottery (สลากออมทรัพย์ทวีสิน ธ.ก.ส.) draws from the official site www.baac.or.th.
# Output: JSON array, newest first: {date, first, last4, last3_1, last3_2}
#   first = รางวัลที่ 1 (7 digits), last4 = รางวัลเลขท้าย 4 ตัว, last3_1/last3_2 = รางวัลเลขท้าย 3 ตัว (2 numbers)
# Prints: NO_UPDATE latest=... | UPDATED latest=... oldest=... count=N file=...
param(
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$KnownLatest = '',
  [int]$Count = 100
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Web.Extensions

function Get-Payload([string]$url) {
  $c = (Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 40).Content
  $ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
  $ser.MaxJsonLength = 100000000
  $sb = New-Object Text.StringBuilder
  foreach ($m in [regex]::Matches($c, 'self\.__next_f\.push\(\[1,"(.*?)"\]\)')) { [void]$sb.Append($ser.DeserializeObject('"' + $m.Groups[1].Value + '"')) }
  return $sb.ToString()
}

# Returns the draw object, $null when the page has no draw, or throws on a network error.
function Get-Draw([string]$date) {
  $all = Get-Payload "https://www.baac.or.th/lottery-results/manual?date=$date"
  $i = $all.IndexOf('{"data":{"drawDate"')
  if ($i -lt 0) { return $null }
  $depth = 0; $inStr = $false; $esc = $false; $end = -1
  for ($p = $i; $p -lt $all.Length; $p++) {
    $ch = $all[$p]
    if ($inStr) { if ($esc) { $esc = $false } elseif ($ch -eq '\') { $esc = $true } elseif ($ch -eq '"') { $inStr = $false }; continue }
    if ($ch -eq '"') { $inStr = $true } elseif ($ch -eq '{') { $depth++ } elseif ($ch -eq '}') { $depth--; if ($depth -eq 0) { $end = $p; break } }
  }
  $ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
  $ser.MaxJsonLength = 100000000
  $d = $ser.DeserializeObject($all.Substring($i, $end - $i + 1))['data']
  $sec = @{}
  foreach ($s in $d['sections']) { $sec[[string]$s['id']] = @($s['numbers']) }
  if (-not $sec.ContainsKey('1') -or -not $sec.ContainsKey('9') -or -not $sec.ContainsKey('6')) { return $null }
  return [pscustomobject][ordered]@{
    date    = $date
    first   = [string]$sec['1'][0]
    last4   = [string]$sec['9'][0]
    last3_1 = [string]$sec['6'][0]
    last3_2 = [string]$sec['6'][1]
  }
}

# The site drops the connection for a date with no draw, so two failed tries count as "no draw".
function Try-Draw([string]$date) {
  for ($t = 0; $t -lt 2; $t++) {
    try { return Get-Draw $date } catch { Start-Sleep -Milliseconds 800 }
  }
  return $null
}

# Recent draw dates listed on the results page.
$main = Get-Payload 'https://www.baac.or.th/lottery-results'
$listed = @([regex]::Matches($main, 'date=(20\d\d-\d\d-\d\d)') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique -Descending)
if ($listed.Count -eq 0) { $listed = @([regex]::Matches($main, '"(20\d\d-\d\d-\d\d)"') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique -Descending) }
if ($listed.Count -eq 0) { throw 'BAAC page lists no draw dates' }
$latestListed = $listed[0]
if ($KnownLatest -and [string]::CompareOrdinal($latestListed, $KnownLatest) -le 0) { "NO_UPDATE latest=$latestListed"; exit 0 }

$found = @{}
foreach ($d in $listed) {
  $r = Try-Draw $d
  if ($r) { $found[$d] = $r }
  Start-Sleep -Milliseconds 200
}
# Older months: probe likely draw days until enough draws are found.
$oldestListed = [datetime]::ParseExact($listed[-1], 'yyyy-MM-dd', $null)
$m = (Get-Date -Year $oldestListed.Year -Month $oldestListed.Month -Day 1).Date.AddMonths(-1)
$misses = 0
while ($found.Count -lt $Count -and $misses -lt 6) {
  $hit = $false
  foreach ($day in 16, 17, 15, 18, 14, 19, 1, 2) {
    $dt = (Get-Date -Year $m.Year -Month $m.Month -Day $day).Date.ToString('yyyy-MM-dd')
    $r = Try-Draw $dt
    Start-Sleep -Milliseconds 200
    if ($r) { $found[$dt] = $r; $hit = $true; break }
  }
  if ($hit) { $misses = 0 } else { $misses++ }
  $m = $m.AddMonths(-1)
}

$rows = @($found.Values | Sort-Object date -Descending | Select-Object -First $Count)
if ($rows.Count -lt $Count) { throw "Only $($rows.Count) draws found, expected $Count" }
foreach ($r in $rows) {
  if ($r.first -notmatch '^\d{7}$' -or $r.last4 -notmatch '^\d{4}$' -or $r.last3_1 -notmatch '^\d{3}$' -or $r.last3_2 -notmatch '^\d{3}$') { throw "Incomplete result for draw $($r.date)" }
}
$json = "[`n" + (($rows | ForEach-Object { $_ | ConvertTo-Json -Compress }) -join ",`n") + "`n]"
$dir = Split-Path -Parent $OutFile
if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
[IO.File]::WriteAllText($OutFile, $json, (New-Object Text.UTF8Encoding($false)))
"UPDATED latest=$($rows[0].date) oldest=$($rows[-1].date) count=$($rows.Count) file=$OutFile"
