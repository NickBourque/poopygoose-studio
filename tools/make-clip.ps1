# Turns a recording of the game into one of the site's move clips (README.md, "Game clips"):
# a muted 960x540 loop as WebM and MP4, and a poster (its first frame), in site/assets/clips/.
#
#   powershell -ExecutionPolicy Bypass -File tools\make-clip.ps1 -In recording.mp4 -Name honk -Start 12.5 -Length 6
#
# -Crop takes ffmpeg's w:h:x:y (in the recording's pixels) to cut a 16:9 piece out of a bigger frame,
# say a window's title bar off. Needs ffmpeg: winget install Gyan.FFmpeg
param(
  [Parameter(Mandatory)] [string] $In,
  [Parameter(Mandatory)] [ValidateSet('honk', 'drop', 'stare')] [string] $Name,
  [double] $Start = 0,
  [Parameter(Mandatory)] [double] $Length,
  [string] $Crop = ''
)
$ErrorActionPreference = 'Stop'
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  throw 'ffmpeg is not installed. Install it with: winget install Gyan.FFmpeg (then open a new terminal)'
}
if (-not (Test-Path $In)) { throw "No recording at $In" }

$out = Join-Path $PSScriptRoot '..\site\assets\clips'
New-Item -ItemType Directory -Force $out | Out-Null
$base = Join-Path $out $Name

$vf = @()
if ($Crop) { $vf += "crop=$Crop" }
$vf += 'scale=960:540:force_original_aspect_ratio=increase', 'crop=960:540', 'fps=30', 'format=yuv420p'
$vf = $vf -join ','
$cut = @('-y', '-v', 'error', '-ss', "$Start", '-t', "$Length", '-i', $In, '-an', '-vf', $vf)

# ffmpeg talks on stderr, which Windows PowerShell treats as an error when it's redirected: go by its exit code.
$ErrorActionPreference = 'Continue'
function Invoke-Ffmpeg([string[]] $ArgList) { ffmpeg @ArgList; if ($LASTEXITCODE) { throw "ffmpeg failed ($LASTEXITCODE)" } }
Invoke-Ffmpeg ($cut + @('-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-movflags', '+faststart', "$base.mp4"))
Invoke-Ffmpeg ($cut + @('-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '38', '-row-mt', '1', "$base.webm"))
Invoke-Ffmpeg @('-y', '-v', 'error', '-i', "$base.mp4", '-frames:v', '1', '-q:v', '4', "$base.jpg")

Get-ChildItem "$base.*" | ForEach-Object { '{0,-10} {1,6:N0} KB' -f $_.Name, ($_.Length / 1KB) }
'Aim for under 1.5 MB a clip. If it is bigger, shorten it or raise -crf in this script.'
