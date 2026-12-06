# Builds the latest N Thai government lottery draws from the GLO official API.
# Output: a JSON array, newest first, one object per draw:
#   {date, first, front3_1, front3_2, back3_1, back3_2, last2}
# Prints one status line:
#   NO_UPDATE latest=YYYY-MM-DD           (when -KnownLatest is already the newest draw)
#   UPDATED latest=... oldest=... count=N file=...
# Any failure throws, so an incomplete file is never written.
param(
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$KnownLatest = '',
  [int]$Count = 100
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$api = 'https://www.glo.or.th/api/lottery'

function Get-Draw([datetime]$dt) {
  $body = @{ date = $dt.ToString('dd'); month = $dt.ToString('MM'); year = $dt.ToString('yyyy') } | ConvertTo-Json -Compress
  for ($try = 0; $try -lt 3; $try++) {
    try {
      $a = Invoke-RestMethod -Method Post -Uri "$api/getLotteryAward" -ContentType 'application/json' -Body $body -TimeoutSec 30
    } catch {
      Start-Sleep -Milliseconds 1500
      continue
    }
    if ($null -eq $a.response -or $null -eq $a.response.data -or $null -eq $a.response.data.first) { return $null }
    $d = $a.response.data
    $f3 = @($d.last3f.number | Sort-Object round | ForEach-Object { [string]$_.value })
    $b3 = @($d.last3b.number | Sort-Object round | ForEach-Object { [string]$_.value })
    return [pscustomobject][ordered]@{
      date     = [string]$a.response.date
      first    = [string]$d.first.number[0].value
      front3_1 = $f3[0]
      front3_2 = $f3[1]
      back3_1  = $b3[0]
      back3_2  = $b3[1]
      last2    = [string]$d.last2.number[0].value
    }
  }
  throw "GLO API request failed 3 times for $($dt.ToString('yyyy-MM-dd'))"
}

$latestResp = Invoke-RestMethod -Method Post -Uri "$api/getLatestLottery" -ContentType 'application/json' -Body '{}' -TimeoutSec 30
$latest = [string]$latestResp.response.date
if ($latest -notmatch '^\d{4}-\d{2}-\d{2}$') { throw "GLO API gave no latest draw date" }
if ($KnownLatest -and [string]::CompareOrdinal($latest, $KnownLatest) -le 0) {
  "NO_UPDATE latest=$latest"
  exit 0
}

$end = [datetime]::ParseExact($latest, 'yyyy-MM-dd', $null)
$found = @{}
$probed = @{}
$days = 1, 2, 3, 16, 17, 30, 31

function Test-Day([datetime]$dt) {
  $k = $dt.ToString('yyyy-MM-dd')
  if ($dt -gt $end -or $probed.ContainsKey($k)) { return }
  $probed[$k] = 1
  $r = Get-Draw $dt
  if ($r) { $found[$r.date] = $r }
  Start-Sleep -Milliseconds 100
}

$monthsBack = 52
while ($true) {
  # Draws normally fall on these days; probe them across the window.
  $m = (Get-Date -Year $end.Year -Month $end.Month -Day 1).Date.AddMonths(-$monthsBack)
  while ($m -le $end) {
    $dim = [datetime]::DaysInMonth($m.Year, $m.Month)
    foreach ($day in $days) { if ($day -le $dim) { Test-Day ((Get-Date -Year $m.Year -Month $m.Month -Day $day).Date) } }
    $m = $m.AddMonths(1)
  }
  # A gap of more than 18 days means a draw fell on an unusual day: probe every day in it.
  $sorted = @($found.Values | Sort-Object date)
  for ($i = 1; $i -lt $sorted.Count; $i++) {
    $a = [datetime]::ParseExact($sorted[$i - 1].date, 'yyyy-MM-dd', $null)
    $b = [datetime]::ParseExact($sorted[$i].date, 'yyyy-MM-dd', $null)
    if (($b - $a).Days -gt 18) { for ($dt = $a.AddDays(1); $dt -lt $b; $dt = $dt.AddDays(1)) { Test-Day $dt } }
  }
  if ($found.Count -ge ($Count + 2) -or $monthsBack -ge 120) { break }
  $monthsBack += 6
}

$rows = @($found.Values | Sort-Object date -Descending | Select-Object -First $Count)
if ($rows.Count -lt $Count) { throw "Only $($rows.Count) draws found, expected $Count" }
foreach ($r in $rows) {
  if ($r.first -notmatch '^\d{6}$' -or $r.last2 -notmatch '^\d{2}$' -or
      $r.front3_1 -notmatch '^\d{3}$' -or $r.front3_2 -notmatch '^\d{3}$' -or
      $r.back3_1 -notmatch '^\d{3}$' -or $r.back3_2 -notmatch '^\d{3}$') {
    throw "Incomplete result for draw $($r.date)"
  }
}
if ($rows[0].date -ne $latest) { throw "Newest draw $($rows[0].date) does not match latest $latest" }

$json = "[`n" + (($rows | ForEach-Object { $_ | ConvertTo-Json -Compress }) -join ",`n") + "`n]"
$dir = Split-Path -Parent $OutFile
if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
[IO.File]::WriteAllText($OutFile, $json, (New-Object Text.UTF8Encoding($false)))
"UPDATED latest=$($rows[0].date) oldest=$($rows[-1].date) count=$($rows.Count) file=$OutFile"
