# Takes one picture of the note with page.js and then clears the headless Chrome it leaves behind
# (on this machine Chrome saves the picture but does not exit; its helper process keeps the profile locked and the next picture fails).
# Only processes of the screenshot profile that are older than 40 seconds are stopped.
# powershell -File shot.ps1 <name> <width> <height> <y> [extra args for page.js]
param([string]$name, [int]$w = 390, [int]$h = 844, [int]$y = 0, [string[]]$more)
$app = Resolve-Path (Join-Path $PSScriptRoot "..\..\..\..\..")
$out = Join-Path $PSScriptRoot ("shots\" + $name + ".png")
Push-Location $app
$a = @("scripts/blog/research/edition2/page.js", "martin-luk", "--shot", $out, "$w", "$h", "$y") + $more
& node @a | Select-Object -Last 1
Pop-Location
$old = (Get-Date).AddSeconds(-40)
Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -like '*home-shot-profile*' -and $_.CreationDate -lt $old } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -Confirm:$false -ErrorAction SilentlyContinue }
if (Test-Path $out) { "picture: " + (Get-Item $out).LastWriteTime } else { "no file" }
