$projectPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$driveLetter = 'Z'
$drive = Get-PSDrive -Name $driveLetter -ErrorAction SilentlyContinue

if ($drive) {
  try {
    subst "${driveLetter}:" /d 2>$null
  } catch {}
}

subst "${driveLetter}:" $projectPath
if ($LASTEXITCODE -ne 0) {
  throw "Unable to map the project to Z:\"
}

Set-Location "${driveLetter}:\"
npx react-native run-android
