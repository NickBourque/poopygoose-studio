# Builds the press kit's downloads (README.md, "Press kit"):
#   site/press/media/poopy-goose-<move>.jpg and .mp4: a 1280x720 still and clip of each move, cut from a
#     recording of the game (the same recordings and crops as the home page's move clips)
#   site/press/poopy-goose-press-kit.zip: those, the logo, both birds and fact-sheet.txt
#
#   powershell -ExecutionPolicy Bypass -File tools\make-press-kit.ps1
#
# -Raw is the folder of recordings (honk.mp4, drop.mp4, stare.mp4); without it, or with -ZipOnly, the stills
# and clips already in site/press/media/ are zipped as they are. Needs ffmpeg: winget install Gyan.FFmpeg
param(
  [string] $Raw = (Join-Path $PSScriptRoot '..\_scratch\clips-raw'),
  [switch] $ZipOnly
)
$ErrorActionPreference = 'Stop'
$site = (Resolve-Path (Join-Path $PSScriptRoot '..\site')).Path
$press = Join-Path $site 'press'
$media = Join-Path $press 'media'
New-Item -ItemType Directory -Force $media | Out-Null

# Each move: its recording's crop (w:h:x:y, 16:9), the clip's start and length, and the still's time.
$moves = @(
  @{ Name = 'honk';  Crop = '1280:720:600:200'; Start = 1.5; Length = 5;   Still = 3.5 },
  @{ Name = 'drop';  Crop = '1280:720:560:140'; Start = 1.5; Length = 3.5; Still = 3.5 },
  @{ Name = 'stare'; Crop = '1280:720:380:220'; Start = 2;   Length = 5.5; Still = 5.5 }
)

function Invoke-Ffmpeg([string[]] $ArgList) {
  $ErrorActionPreference = 'Continue'
  & ffmpeg @ArgList
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed: $($ArgList -join ' ')" }
}

if (-not $ZipOnly -and (Test-Path $Raw)) {
  if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    throw 'ffmpeg is not installed. Install it with: winget install Gyan.FFmpeg (then open a new terminal)'
  }
  foreach ($m in $moves) {
    $in = Join-Path $Raw "$($m.Name).mp4"
    if (-not (Test-Path $in)) { Write-Host "No recording at $in, keeping the one there"; continue }
    $out = Join-Path $media "poopy-goose-$($m.Name)"
    Invoke-Ffmpeg @('-y', '-v', 'error', '-ss', "$($m.Still)", '-i', $in, '-vf', "crop=$($m.Crop)", '-frames:v', '1', '-q:v', '2', "$out.jpg")
    Invoke-Ffmpeg @('-y', '-v', 'error', '-ss', "$($m.Start)", '-t', "$($m.Length)", '-i', $in, '-an',
      '-vf', "crop=$($m.Crop),format=yuv420p", '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-movflags', '+faststart', "$out.mp4")
    Write-Host "Cut $($m.Name)"
  }
} elseif (-not $ZipOnly) {
  Write-Host "No recordings at ${Raw}: zipping the stills and clips already there"
}

# The zip, its files under the names the fact sheet gives them.
$stage = Join-Path ([IO.Path]::GetTempPath()) "poopy-goose-press-kit"
if (Test-Path $stage) { Remove-Item -Recurse -Force $stage }
New-Item -ItemType Directory $stage | Out-Null
Copy-Item (Join-Path $press 'fact-sheet.txt') $stage
Copy-Item (Join-Path $site 'assets\logo.png') (Join-Path $stage 'logo.png')
Copy-Item (Join-Path $site 'assets\goose-paper.png') (Join-Path $stage 'goose.png')
Copy-Item (Join-Path $site 'assets\bill-paper.png') (Join-Path $stage 'bill.png')
Copy-Item (Join-Path $media '*') $stage
$zip = Join-Path $press 'poopy-goose-press-kit.zip'
if (Test-Path $zip) { Remove-Item -Force $zip }
Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip
Remove-Item -Recurse -Force $stage
'{0} ({1:N1} MB): update the size on the Download everything button in site/press/index.html if it changed' -f $zip, ((Get-Item $zip).Length / 1MB)
