<#
.SYNOPSIS
  Zip the CHEM 181 Study Hub repo (Fa_26_CHM_181) into the folder one level above it, without PDFs.

.DESCRIPTION
  Finds the repo by name, in this order: the git root of the current folder, .\Fa_26_CHM_181,
  the script's own folder, <script folder>\Fa_26_CHM_181. Run it from the repo, from 0_CHEM_181,
  or point it anywhere with -Path.
  Output: 0_CHEM_181\Fa_26_CHM_181_<yyyyMMdd_HHmmss>_nopdf.zip, entries rooted at Fa_26_CHM_181/.

  Repo weight by type (Dec 2026): slides/decks .pptx ~91 MB, .pdf ~38 MB, quiz/ACS/HW .png ~8 MB,
  everything else < 2 MB. Dropping PDFs alone still leaves the .pptx decks; add -NoPptx for a slim zip.

.PARAMETER Path
  Repo folder, if it can't be found automatically.

.PARAMETER NoPptx
  Also leave out the PowerPoint originals (slides/decks/*.pptx, ~91 MB). The slide viewer still
  needs the PDFs, so a -NoPptx zip has no slide decks at all.

.PARAMETER Exclude
  Extra wildcard patterns to leave out, matched against the file name and the repo-relative path
  (e.g. 'acs/*', '*.png').

.PARAMETER GitOnly
  Zip only what git would commit: tracked files plus untracked files not ignored by .gitignore.

.PARAMETER NoRoot
  Put files at the top of the zip instead of under Fa_26_CHM_181/.

.EXAMPLE
  .\zip_hub_nopdf.ps1
.EXAMPLE
  .\zip_hub_nopdf.ps1 -NoPptx
#>
[CmdletBinding()]
param(
  [string]   $Path = '',
  [switch]   $NoPptx,
  [string[]] $Exclude = @(),
  [switch]   $GitOnly,
  [switch]   $NoRoot
)

$RepoName = 'Fa_26_CHM_181'
$KeepGit  = $false
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Format-Size([long]$b) {
  if ($b -ge 1GB) { '{0:N2} GB' -f ($b / 1GB) }
  elseif ($b -ge 1MB) { '{0:N2} MB' -f ($b / 1MB) }
  elseif ($b -ge 1KB) { '{0:N1} KB' -f ($b / 1KB) }
  else { "$b B" }
}
function Say([string]$tag, [string]$msg, [string]$color = 'Cyan') {
  Write-Host ("[{0}] " -f $tag) -ForegroundColor $color -NoNewline; Write-Host $msg
}

# ---------- resolve repo root ----------
$hasGit = [bool](Get-Command git -ErrorAction SilentlyContinue)
# Windows PowerShell 5.1 turns native stderr into a terminating error under 'Stop', so relax it around git.
function Invoke-Git { $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
  try { & git @args 2>$null } finally { $ErrorActionPreference = $old } }
function Get-GitTop([string]$dir) {
  if (-not $hasGit) { return $null }
  $top = Invoke-Git -C $dir rev-parse --show-toplevel
  if ($LASTEXITCODE -eq 0 -and $top) { return (Resolve-Path -LiteralPath $top).Path }
  return $null
}
$root = $null
if ($Path) {
  $root = (Resolve-Path -LiteralPath $Path).Path
  $t = Get-GitTop $root; if ($t) { $root = $t }
} else {
  $here = (Get-Location).Path
  $cands = @((Get-GitTop $here), (Join-Path $here $RepoName))
  if ($PSScriptRoot) { $cands += @($PSScriptRoot, (Join-Path $PSScriptRoot $RepoName)) }
  foreach ($c in $cands) {
    if ($c -and (Test-Path -LiteralPath $c -PathType Container) -and ((Split-Path $c -Leaf) -eq $RepoName)) {
      $root = (Resolve-Path -LiteralPath $c).Path; break
    }
  }
  if (-not $root) { throw "Can't find $RepoName from '$here' or the script folder. Pass -Path <repo>." }
}
$root   = $root.TrimEnd('\', '/')
if ((Split-Path $root -Leaf) -ne $RepoName) { Say 'WARN' "zipping '$(Split-Path $root -Leaf)', not $RepoName" 'Yellow' }
if (-not (Test-Path -LiteralPath (Join-Path $root 'index.html'))) { Say 'WARN' 'no index.html at the repo root - is this the hub?' 'Yellow' }
$name   = Split-Path $root -Leaf
$parent = Split-Path $root -Parent
if (-not $parent) { throw "Repo root '$root' has no parent directory to write into." }

$stamp   = Get-Date -Format 'yyyyMMdd_HHmmss'
$tag     = if ($NoPptx) { 'nopdf_nopptx' } else { 'nopdf' }
$zipPath = Join-Path $parent ("{0}_{1}_{2}.zip" -f $name, $stamp, $tag)

Say 'ZIP' "repo    : $root"
Say 'ZIP' "output  : $zipPath"

# ---------- collect files ----------
Say 'SCAN' 'collecting files...'
if ($GitOnly) {
  if (-not $hasGit) { throw '-GitOnly needs git on PATH.' }
  $rel = Invoke-Git -C $root ls-files --cached --others --exclude-standard
  if ($LASTEXITCODE -ne 0) { throw "'$root' is not a git repo (needed for -GitOnly)." }
  $files = foreach ($r in $rel) {
    $p = Join-Path $root ($r -replace '/', '\')
    if (Test-Path -LiteralPath $p -PathType Leaf) { Get-Item -LiteralPath $p -Force }
  }
} else {
  $files = Get-ChildItem -LiteralPath $root -Recurse -File -Force
}

$keep = New-Object System.Collections.Generic.List[object]
$skippedPdf = 0; $skippedPdfBytes = 0L; $skippedOther = 0; $skippedOtherBytes = 0L
$skippedPptx = 0; $skippedPptxBytes = 0L
foreach ($f in $files) {
  $relPath = $f.FullName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
  if (-not $KeepGit -and ($relPath -eq '.git' -or $relPath -like '.git/*')) { continue }
  if ($f.Extension -ieq '.pdf') { $skippedPdf++; $skippedPdfBytes += $f.Length; continue }
  if ($NoPptx -and $f.Extension -ieq '.pptx') { $skippedPptx++; $skippedPptxBytes += $f.Length; continue }
  $hit = $false
  foreach ($pat in $Exclude) {
    $pp = $pat -replace '\\', '/'
    if ($f.Name -like $pp -or $relPath -like $pp) { $hit = $true; break }
  }
  if ($hit) { $skippedOther++; $skippedOtherBytes += $f.Length; continue }
  $keep.Add([pscustomobject]@{ File = $f; Rel = $relPath })
}

$total = $keep.Count
$totalBytes = ($keep | ForEach-Object { $_.File.Length } | Measure-Object -Sum).Sum
if (-not $totalBytes) { $totalBytes = 0 }
Say 'SCAN' ("{0} files to zip ({1})" -f $total, (Format-Size $totalBytes))
Say 'SKIP' ("{0} PDFs left out ({1})" -f $skippedPdf, (Format-Size $skippedPdfBytes)) 'Yellow'
if ($NoPptx) { Say 'SKIP' ("{0} .pptx left out ({1})" -f $skippedPptx, (Format-Size $skippedPptxBytes)) 'Yellow' }
if ($Exclude.Count) { Say 'SKIP' ("{0} files matched -Exclude ({1})" -f $skippedOther, (Format-Size $skippedOtherBytes)) 'Yellow' }
# what is still heavy in the zip
$keep | Group-Object { if ($_.File.Extension) { $_.File.Extension.ToLower() } else { '(none)' } } |
  ForEach-Object { [pscustomobject]@{ Ext = $_.Name; Files = $_.Count; Bytes = ($_.Group | ForEach-Object { $_.File.Length } | Measure-Object -Sum).Sum } } |
  Sort-Object Bytes -Descending | Select-Object -First 6 |
  ForEach-Object { Write-Host ("       {0,-8} {1,5} files  {2,10}" -f $_.Ext, $_.Files, (Format-Size $_.Bytes)) }
$big = $keep | Sort-Object { $_.File.Length } -Descending | Select-Object -First 5
Say 'SCAN' 'largest files kept:'
$big | ForEach-Object { Write-Host ("       {0,10}  {1}" -f (Format-Size $_.File.Length), $_.Rel) }
if (-not $NoPptx -and ($keep | Where-Object { $_.File.Extension -ieq '.pptx' })) {
  Say 'HINT' 'the .pptx decks are still in - add -NoPptx for a slim zip' 'DarkGray'
}
if ($total -eq 0) { Say 'DONE' 'nothing to zip.' 'Yellow'; return }

# ---------- write zip with progress ----------
$sw = [Diagnostics.Stopwatch]::StartNew()
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
$done = 0; $doneBytes = 0L; $failed = @()
try {
  foreach ($k in $keep) {
    $entry = if ($NoRoot) { $k.Rel } else { "$name/$($k.Rel)" }
    try {
      [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $zip, $k.File.FullName, $entry, [System.IO.Compression.CompressionLevel]::Optimal)
    } catch {
      $failed += "$($k.Rel)  ($($_.Exception.Message))"
    }
    $done++; $doneBytes += $k.File.Length
    if ($done % 10 -eq 0 -or $done -eq $total) {
      $pct = if ($totalBytes -gt 0) { [int](100 * $doneBytes / $totalBytes) } else { [int](100 * $done / $total) }
      Write-Progress -Activity "Zipping $name ($tag)" `
        -Status ("{0}/{1} files | {2} / {3}" -f $done, $total, (Format-Size $doneBytes), (Format-Size $totalBytes)) `
        -CurrentOperation $k.Rel -PercentComplete ([Math]::Min($pct, 100))
    }
  }
} finally {
  $zip.Dispose()
  Write-Progress -Activity "Zipping $name ($tag)" -Completed
}
$sw.Stop()

# ---------- summary ----------
$zipSize = (Get-Item -LiteralPath $zipPath).Length
Say 'DONE' ("{0} files | {1} -> {2} in {3:N1}s" -f ($done - $failed.Count), (Format-Size $totalBytes), (Format-Size $zipSize), $sw.Elapsed.TotalSeconds) 'Green'
Say 'DONE' $zipPath 'Green'
if ($failed.Count) {
  Say 'WARN' ("{0} file(s) could not be read (locked, or OneDrive online-only and offline):" -f $failed.Count) 'Red'
  $failed | ForEach-Object { Write-Host "       $_" }
}
