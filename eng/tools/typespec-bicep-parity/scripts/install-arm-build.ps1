<#
.SYNOPSIS
Build @azure-tools/typespec-azure-resource-manager from a typespec-azure checkout and install
it into a specs checkout, to run the parity report against an unreleased ARM library.

.DESCRIPTION
Compiles the package's TypeScript with the specs checkout's own installed compiler packages
(which must be the versions the typespec-azure branch targets), then replaces the installed
package's dist/, lib/ and package.json in the specs checkout's node_modules. The installed
version is set to -Version (default: <branch version>-dev.<commit>) so reports and the
`refresh.ps1` extract cache record which build was used.

Use a dedicated specs checkout: this modifies its node_modules. Re-run `pnpm install` there
to restore the published package.

.EXAMPLE
pwsh eng/tools/typespec-bicep-parity/scripts/install-arm-build.ps1 `
  -TypeSpecAzure C:\src\bicep-parity\typespec-azure-dec -Specs C:\src\bicep-parity\specs-dec
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)] [string] $TypeSpecAzure,
  [Parameter(Mandatory)] [string] $Specs,
  [string] $Version
)
$ErrorActionPreference = 'Stop'
$package = Join-Path $TypeSpecAzure 'packages/typespec-azure-resource-manager'
$commit = (git -C $TypeSpecAzure rev-parse HEAD).Trim()
$manifest = Get-Content (Join-Path $package 'package.json') -Raw | ConvertFrom-Json
if (-not $Version) { $Version = "$($manifest.version)-dev.$($commit.Substring(0, 10))" }

$installed = Join-Path $Specs 'node_modules/@azure-tools/typespec-azure-resource-manager'
if (-not (Test-Path $installed)) { throw "Install the specs dependencies first: $installed not found." }
$target = (Get-Item $installed).ResolvedTarget
if (-not $target) { $target = (Resolve-Path $installed).Path }

# Build next to the installed package so module resolution finds the exact compiler packages and dependencies it uses.
$build = Join-Path (Split-Path (Split-Path $target)) '.arm-build'
Remove-Item -Recurse -Force $build -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force $build | Out-Null
foreach ($item in 'src', 'lib', 'generated-defs', 'package.json', 'tspconfig.yaml') {
  if (Test-Path (Join-Path $package $item)) { Copy-Item -Recurse (Join-Path $package $item) $build }
}
# Type declarations that are dev dependencies of the package (not installed with it).
New-Item -ItemType Directory -Force (Join-Path $build 'shims') | Out-Null
'declare module "pluralize" { const pluralize: { (word: string, count?: number, inclusive?: boolean): string; singular(word: string): string; plural(word: string): string; isSingular(word: string): boolean; isPlural(word: string): boolean }; export default pluralize; }' |
  Set-Content (Join-Path $build 'shims/pluralize.d.ts')
@{
  compilerOptions = @{
    module = 'nodenext'; moduleResolution = 'nodenext'; target = 'es2022'; lib = @('es2023')
    strict = $true; declaration = $true; skipLibCheck = $true; verbatimModuleSyntax = $true
    outDir = 'dist'; rootDir = '.'; types = @('node'); typeRoots = @((Join-Path $Specs 'node_modules/@types'))
  }
  include = @('src/**/*.ts', 'generated-defs/**/*.ts', 'shims/*.d.ts')
  exclude = @('**/*.test.*', 'generated-defs/*-test.ts', 'src/testing/**')
} | ConvertTo-Json -Depth 4 | Set-Content (Join-Path $build 'tsconfig.json')

$tsc = Join-Path $Specs 'node_modules/typescript/bin/tsc'
Push-Location $build
try {
  & node $tsc -p tsconfig.json
  if ($LASTEXITCODE -ne 0) { throw "tsc failed building the ARM library from $commit" }
} finally { Pop-Location }

foreach ($dir in 'dist', 'lib') {
  Remove-Item -Recurse -Force (Join-Path $target $dir) -ErrorAction SilentlyContinue
  Copy-Item -Recurse (Join-Path $build $dir) (Join-Path $target $dir)
}
$installedManifest = Get-Content (Join-Path $target 'package.json') -Raw | ConvertFrom-Json
$manifest.version = $Version
# Keep the installed package's resolved dependency specs; the source manifest uses workspace/catalog protocols.
foreach ($field in 'dependencies', 'peerDependencies', 'devDependencies') {
  if ($installedManifest.PSObject.Properties[$field]) { $manifest.$field = $installedManifest.$field }
}
$manifest | ConvertTo-Json -Depth 10 | Set-Content (Join-Path $target 'package.json')
Write-Host "Installed @azure-tools/typespec-azure-resource-manager $Version (typespec-azure $commit) into $target"
