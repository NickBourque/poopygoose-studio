# Builds the press kit's downloads (README.md, "Press kit"):
#   site/press/media/poopy-goose-<move>.jpg and .mp4: a 1280x720 still and clip of each move, cut from a
#     recording of the game (the same recordings and crops as the home page's move clips)
#     (the stills are the clips' thumbnails on the page)
#   site/press/media/thumbs/: WebP thumbnails for the page of the screenshots (media/screens/*.png, 1920x1080,
#     captured in the game) and the birds (media/goose.png, bill.png, birds.png, exported from the game)
#   site/press/poopy-goose-press-kit.zip: the clips, the screenshots, the logo, the birds and fact-sheet.txt
#
#   powershell -ExecutionPolicy Bypass -File tools\make-press-kit.ps1
#
# -Raw is the folder of recordings (honk.mp4, drop.mp4, stare.mp4); without it, or with -ZipOnly, the stills
# and clips already in site/press/media/ are kept as they are. Needs ffmpeg: winget install Gyan.FFmpeg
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

# The page's thumbnails: each screenshot at 960 wide, each bird 440 tall, as WebP.
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  $thumbs = Join-Path $media 'thumbs'
  New-Item -ItemType Directory -Force $thumbs | Out-Null
  foreach ($png in Get-ChildItem (Join-Path $media 'screens\*.png')) {
    Invoke-Ffmpeg @('-y', '-v', 'error', '-i', $png.FullName, '-vf', 'scale=960:-1:flags=lanczos', '-c:v', 'libwebp', '-quality', '82',
      (Join-Path $thumbs "$($png.BaseName).webp"))
  }
  foreach ($bird in 'goose', 'bill', 'birds') {
    Invoke-Ffmpeg @('-y', '-v', 'error', '-i', (Join-Path $media "$bird.png"), '-vf', 'scale=-1:440:flags=lanczos', '-c:v', 'libwebp', '-quality', '85',
      (Join-Path $thumbs "$bird.webp"))
  }
}

# The zip, its files under the names the fact sheet gives them.
$stage = Join-Path ([IO.Path]::GetTempPath()) "poopy-goose-press-kit"
if (Test-Path $stage) { Remove-Item -Recurse -Force $stage }
New-Item -ItemType Directory $stage | Out-Null
Copy-Item (Join-Path $press 'fact-sheet.txt') $stage
Copy-Item (Join-Path $site 'assets\logo.png') (Join-Path $stage 'logo.png')
foreach ($bird in 'goose', 'bill', 'birds') { Copy-Item (Join-Path $media "$bird.png") $stage }
Copy-Item (Join-Path $media '*.mp4') $stage
New-Item -ItemType Directory (Join-Path $stage 'screenshots') | Out-Null
Copy-Item (Join-Path $media 'screens\*.png') (Join-Path $stage 'screenshots')
$zip = Join-Path $press 'poopy-goose-press-kit.zip'
if (Test-Path $zip) { Remove-Item -Force $zip }
# Each entry added by hand with a forward slash: Windows PowerShell 5.1's zippers write the screenshots/ folder
# with a backslash, which a Mac unzips as one file called "screenshots\....png".
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open($zip, [IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($file in Get-ChildItem $stage -Recurse -File) {
    $name = $file.FullName.Substring($stage.Length).TrimStart('\').Replace('\', '/')
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $name, [IO.Compression.CompressionLevel]::Optimal)
  }
} finally { $archive.Dispose() }
Remove-Item -Recurse -Force $stage
'{0} ({1:N1} MB): update the size on the Download everything button in site/press/index.html if it changed' -f $zip, ((Get-Item $zip).Length / 1MB)
