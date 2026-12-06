# Builds the latest draws of สลากออมสินพิเศษ 1 ปี (GSB) from the official site psc.gsb.or.th.
# Uses the 100-baht series (salak-1year-100) and, for dates before it began, the 20-baht series (salak-1year).
# Output: JSON array, newest first: {date, unit, round, first, last4_1, last4_2, last3}
#   unit = 100 or 20 (baht per unit), round = งวด/หมวด of the first prize, first = รางวัลที่ 1 (7 digits)
#   last4_1/last4_2 = รางวัลเลขท้าย 4 ตัว (the 20-baht series has 2, the 100-baht series 1: last4_2 is "")
#   last3 = รางวัลเลขท้าย 3 ตัว (100-baht series only; "" otherwise)
# Prints: NO_UPDATE latest=... | UPDATED latest=... oldest=... count=N file=...
param(
  [Parameter(Mandatory = $true)][string]$OutFile,
  [string]$KnownLatest = '',
  [int]$Count = 100
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Web.Extensions

function Get-Html([string]$u) {
  for ($t = 0; $t -lt 3; $t++) { try { return (Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 40).Content } catch { Start-Sleep -Seconds 2 } }
  throw "GSB request failed 3 times: $u"
}
function Get-NuxtArray([string]$html) {
  $i = $html.IndexOf('__NUXT_DATA__'); if ($i -lt 0) { throw 'no __NUXT_DATA__' }
  $s = $html.IndexOf('>', $i) + 1; $e = $html.IndexOf('</script>', $s)
  $ser = New-Object System.Web.Script.Serialization.JavaScriptSerializer
  $ser.MaxJsonLength = 100000000; $ser.RecursionLimit = 1000
  return , $ser.DeserializeObject($html.Substring($s, $e - $s))
}
function Resolve-Nuxt($arr, $idx, $depth = 0) {
  if ($depth -gt 60) { return $null }
  $v = $arr[$idx]
  if ($null -eq $v) { return $null }
  if ($v -is [System.Collections.IDictionary]) {
    $o = [ordered]@{}
    foreach ($k in $v.Keys) { $ref = $v[$k]; if ($ref -is [int]) { $o[$k] = Resolve-Nuxt $arr $ref ($depth + 1) } else { $o[$k] = $ref } }
    return $o
  }
  if ($v -is [object[]]) {
    if ($v.Count -ge 1 -and $v[0] -is [string] -and @('Reactive', 'ShallowReactive', 'Ref', 'ShallowRef', 'EmptyRef', 'EmptyShallowRef', 'Set', 'Map', 'NuxtError') -contains $v[0]) {
      if ($v.Count -ge 2 -and $v[1] -is [int]) { return Resolve-Nuxt $arr $v[1] ($depth + 1) }
      return $null
    }
    $list = New-Object System.Collections.ArrayList
    foreach ($ref in $v) { if ($ref -is [int]) { [void]$list.Add((Resolve-Nuxt $arr $ref ($depth + 1))) } else { [void]$list.Add($ref) } }
    return , $list.ToArray()
  }
  return $v
}
function Get-Data([string]$html) {
  $root = Resolve-Nuxt (Get-NuxtArray $html) 0
  $k = @($root.data.Keys)[0]
  return $root.data[$k].data
}

$types = Get-Data (Get-Html 'https://psc.gsb.or.th/')
$t100 = $types | Where-Object { $_.salakTypeUrl -eq 'salak-1year-100' }
$t20 = $types | Where-Object { $_.salakTypeUrl -eq 'salak-1year' }
if (-not $t100 -or -not $t20) { throw 'GSB salak types changed' }
$d100 = @($t100.releaseDates | ForEach-Object { [string]$_.releaseDateValue } | Where-Object { $_ })
$d20 = @($t20.releaseDates | ForEach-Object { [string]$_.releaseDateValue } | Where-Object { $_ })
$latest = @($d100 | Sort-Object -Descending)[0]
if ($KnownLatest -and [string]::CompareOrdinal($latest, $KnownLatest) -le 0) { "NO_UPDATE latest=$latest"; exit 0 }
$start100 = @($d100 | Sort-Object)[0]
$plan = @()
foreach ($d in $d100) { $plan += [pscustomobject]@{ date = $d; slug = 'salak-1year-100'; unit = 100 } }
foreach ($d in $d20) { if ([string]::CompareOrdinal($d, $start100) -lt 0) { $plan += [pscustomobject]@{ date = $d; slug = 'salak-1year'; unit = 20 } } }
$plan = @($plan | Sort-Object date -Descending | Select-Object -First $Count)

# Thai prize labels built from character codes so the script reads the same under any code page
# (Windows PowerShell 5.1 reads a script without a BOM in the system code page).
$rankFirst = [string]([char]0x0e2d + [char]0x0e31 + [char]0x0e19 + [char]0x0e14 + [char]0x0e31 + [char]0x0e1a + [char]0x0e17 + [char]0x0e35 + [char]0x0e48 + ' 1')  # first prize
$rankLast4 = [string]([char]0x0e40 + [char]0x0e25 + [char]0x0e02 + [char]0x0e17 + [char]0x0e49 + [char]0x0e32 + [char]0x0e22 + ' 4 ' + [char]0x0e15 + [char]0x0e31 + [char]0x0e27)  # last 4 digits
$rankLast3 = [string]([char]0x0e40 + [char]0x0e25 + [char]0x0e02 + [char]0x0e17 + [char]0x0e49 + [char]0x0e32 + [char]0x0e22 + ' 3 ' + [char]0x0e15 + [char]0x0e31 + [char]0x0e27)  # last 3 digits

$rows = @()
foreach ($p in $plan) {
  $dt = [datetime]::ParseExact($p.date, 'yyyy-MM-dd', $null)
  $data = Get-Data (Get-Html ("https://psc.gsb.or.th/resultsalak/{0}/{1}" -f $p.slug, $dt.ToString('ddMMyyyy')))
  $first = $null; $round = ''; $l4 = @(); $l3 = ''
  foreach ($it in $data.items) {
    $res = @($it.lotteryResults)
    if ($it.rank -eq $rankFirst) {
      $m = [regex]::Match([string]$res[0], '^(.*\S)\s+(\d{7})$')
      if ($m.Success) { $round = $m.Groups[1].Value; $first = $m.Groups[2].Value }
    } elseif ($it.rank -eq $rankLast4) { $l4 = @($res | ForEach-Object { [string]$_ }) }
    elseif ($it.rank -eq $rankLast3) { $l3 = [string]$res[0] }
  }
  if (-not $first -or $l4.Count -lt 1) { throw "Incomplete GSB result for $($p.slug) $($p.date)" }
  $rows += [pscustomobject][ordered]@{
    date = $p.date; unit = $p.unit; round = $round; first = $first
    last4_1 = $l4[0]; last4_2 = $(if ($l4.Count -gt 1) { $l4[1] } else { '' }); last3 = $l3
  }
  Start-Sleep -Milliseconds 200
}
foreach ($r in $rows) {
  if ($r.first -notmatch '^\d{7}$' -or $r.last4_1 -notmatch '^\d{4}$' -or ($r.last4_2 -and $r.last4_2 -notmatch '^\d{4}$') -or ($r.last3 -and $r.last3 -notmatch '^\d{3}$')) { throw "Bad digits for draw $($r.date)" }
  if ($r.unit -eq 100 -and -not $r.last3) { throw "Missing 3-digit prize for $($r.date)" }
}
$json = "[`n" + (($rows | ForEach-Object { $_ | ConvertTo-Json -Compress }) -join ",`n") + "`n]"
$dir = Split-Path -Parent $OutFile
if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
[IO.File]::WriteAllText($OutFile, $json, (New-Object Text.UTF8Encoding($false)))
"UPDATED latest=$($rows[0].date) oldest=$($rows[-1].date) count=$($rows.Count) file=$OutFile"
