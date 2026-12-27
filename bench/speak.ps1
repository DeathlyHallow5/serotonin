# Reads the phrases aloud with the voices installed in Windows and saves 16 kHz mono WAV files. A recording of your own in
# bench/recordings/<id>.wav takes the place of the synthetic one.
param([string]$Out = (Join-Path $PSScriptRoot 'audio'))
Add-Type -AssemblyName System.Speech
New-Item -ItemType Directory -Force $Out | Out-Null
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, 'Sixteen', 'Mono')
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voices = $synth.GetInstalledVoices() | Where-Object Enabled | ForEach-Object { $_.VoiceInfo }
$phrases = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'phrases.json') | ConvertFrom-Json
foreach ($p in $phrases) {
  $voice = $voices | Where-Object { $_.Culture.TwoLetterISOLanguageName -eq $p.lang } | Select-Object -Last 1
  if (-not $voice) { Write-Warning "no $($p.lang) voice, $($p.id) skipped"; continue }
  $synth.SelectVoice($voice.Name)
  $synth.SetOutputToWaveFile((Join-Path $Out "$($p.id).wav"), $format)
  $synth.Speak($p.text)
}
$synth.Dispose()
