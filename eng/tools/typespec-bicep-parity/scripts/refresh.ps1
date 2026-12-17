<#
.SYNOPSIS
Refresh the TypeSpec <-> Bicep parity report end to end.

.DESCRIPTION
Optionally updates the specs and bicep-types-az checkouts, runs every stage of
eng/tools/typespec-bicep-parity, retries failed extracts once with a longer timeout,
runs the `check` stage, and optionally commits and pushes the report branch.
Extract results are cached in -Work per project; they are redone automatically when the
specs commit differs from the one recorded in the work directory.

.EXAMPLE
pwsh eng/tools/typespec-bicep-parity/scripts/refresh.ps1 `
  -Specs C:\src\bicep-parity\specs -Bicep C:\src\bicep-types-az `
  -Work C:\src\bicep-parity\work -ReportBranch C:\src\bicep-parity\report-branch `
  -Lint C:\src\lint\...\categories.json -UpdateRepos -Publish
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)] [string] $Specs,
  [Parameter(Mandatory)] [string] $Bicep,
  [Parameter(Mandatory)] [string] $Work,
  # Checkout of the report branch; the report goes in Report_<yyyyMMdd>_arm-bicep-parity, history.csv and burndown-plan.json at its root.
  [Parameter(Mandatory)] [string] $ReportBranch,
  # provider-or-resource-operation report (categories.json) for the same specs commit.
  [string] $Lint,
  # Comma-separated ARM linter rules to enable during extract and correlate with the issues (rules.md).
  [string] $Rules,
  # Label for the installed ARM library (e.g. a local build from scripts/install-arm-build.ps1) and its typespec-azure commit.
  [string] $ArmLibrary,
  [string] $ArmLibraryCommit,
  # Previous snapshot's report directory, compared in changes.md (default: the latest other Report_* in -ReportBranch).
  [string] $Previous,
  # Report directory built from the same inputs with the released ARM library (isolates the library's effect in changes.md).
  [string] $LibraryBaseline,
  [string] $Date = (Get-Date -Format 'yyyy-MM-dd'),
  [int] $Concurrency = 6,
  [int] $Timeout = 300,
  # git pull --ff-only the specs and bicep-types-az checkouts first.
  [switch] $UpdateRepos,
  # Install the specs repo's dependencies (uses the npm registry configured on this machine).
  [switch] $Install,
  # Recompute the burndown baseline instead of reusing burndown-plan.json.
  [switch] $Replan,
  [string] $PlanStart,
  # Commit and push the report branch after a clean check.
  [switch] $Publish
)
$ErrorActionPreference = 'Stop'
$tool = Resolve-Path (Join-Path $PSScriptRoot '..\cmd\typespec-bicep-parity.js')
$out = Join-Path $ReportBranch ("Report_{0}_arm-bicep-parity" -f ($Date -replace '-', ''))
$history = Join-Path $ReportBranch 'history.csv'

function Invoke-Native([string] $exe, [string[]] $arguments) {
  & $exe @arguments
  if ($LASTEXITCODE -ne 0) { throw "$exe $($arguments -join ' ') failed with exit code $LASTEXITCODE" }
}

if ($UpdateRepos) {
  foreach ($repo in $Specs, $Bicep) { Invoke-Native git @('-C', $repo, 'pull', '--ff-only', '--quiet') }
}
if ($Install -or -not (Test-Path (Join-Path $Specs 'node_modules'))) {
  Push-Location $Specs
  try { Invoke-Native npx @('--yes', 'pnpm', 'install', '--frozen-lockfile') } finally { Pop-Location }
}

New-Item -ItemType Directory -Force $Work | Out-Null
$specsCommit = (git -C $Specs rev-parse HEAD).Trim()
$installedArm = (Get-Content (Join-Path $Specs 'node_modules/@azure-tools/typespec-azure-resource-manager/package.json') -Raw | ConvertFrom-Json).version
# Extract results depend on the specs commit, the installed ARM library and the enabled rules.
$stampValue = "$specsCommit|$installedArm|$Rules"
$stamp = Join-Path $Work 'specs-commit.txt'
$force = -not (Test-Path $stamp) -or (Get-Content $stamp -Raw).Trim() -ne $stampValue
if ($force) { Write-Host "Inputs changed ($stampValue): extract results will be redone." }

$common = @('--bicep', $Bicep, '--specs', $Specs, '--work', $Work, '--out', $out, '--date', $Date, '--history', $history,
  '--concurrency', "$Concurrency")
if ($Lint) { $common += @('--lint', $Lint) }
if ($Rules) { $common += @('--rules', $Rules) }
$common += @('--arm-library', $(if ($ArmLibrary) { $ArmLibrary } else { $installedArm }))
if ($ArmLibraryCommit) { $common += @('--arm-library-commit', $ArmLibraryCommit) }
if (-not $Previous) {
  $Previous = Get-ChildItem $ReportBranch -Directory -Filter 'Report_*_arm-bicep-parity' | Where-Object { $_.FullName -ne (Resolve-Path -LiteralPath $out -ErrorAction SilentlyContinue).Path -and $_.Name -lt (Split-Path $out -Leaf) } |
    Sort-Object Name | Select-Object -Last 1 -ExpandProperty FullName
}
if ($Previous) { $common += @('--previous', $Previous) }
if ($LibraryBaseline) { $common += @('--library-baseline', $LibraryBaseline) }
if ($PlanStart) { $common += @('--plan-start', $PlanStart) }
if ($Replan) { $common += '--replan' }

Invoke-Native node (@($tool, 'inventory') + $common)
Invoke-Native node (@($tool, 'extract') + $common + @('--timeout', "$Timeout") + $(if ($force) { @('--force') } else { @() }))
Set-Content $stamp $stampValue

# Retry failed extracts once with a longer timeout.
$failed = Get-ChildItem (Join-Path $Work 'extract') -Filter *.json | Where-Object { (Get-Content $_.FullName -Raw | ConvertFrom-Json).error }
foreach ($file in $failed) {
  $dir = $file.BaseName -replace '__', '/'
  Write-Host "Retrying extract for $dir"
  Invoke-Native node (@($tool, 'extract') + $common + @('--filter', $dir, '--force', '--timeout', '1200'))
}

Invoke-Native node (@($tool, 'report') + $common)
& node $tool check @common
if ($LASTEXITCODE -ne 0) { throw "check reported errors; fix them before publishing ($out)" }

if ($Publish) {
  Invoke-Native git @('-C', $ReportBranch, 'add', '-A')
  Invoke-Native git @('-C', $ReportBranch, 'commit', '-q', '-m', "Bicep parity report snapshot $Date (specs $($specsCommit.Substring(0, 10)))")
  Invoke-Native git @('-C', $ReportBranch, 'push', '-q')
}
Write-Host "Report: $out"
