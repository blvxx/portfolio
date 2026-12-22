$ErrorActionPreference = "Stop"
$path = Join-Path $PSScriptRoot "..\scripts\cleanup_hookstorm_duplicate_branches.ps1"
$resolved = (Resolve-Path $path).Path
$tokens = $null
$errors = $null
[void][System.Management.Automation.Language.Parser]::ParseFile($resolved, [ref]$tokens, [ref]$errors)
if ($errors.Count -gt 0) {
    $errors | ForEach-Object { Write-Error $_.Message }
    throw "HookStorm branch-cleanup script has parse errors."
}
$source = Get-Content -Raw $resolved
$expected = @(
    "feat/baseline-config-fingerprints-after-pr19",
    "feat/first-public-alpha-release-after-pr20",
    "feat/secure-remote-transport-after-alpha",
    "phase-3/evidence-correlation-graph-ci"
)
foreach ($branch in $expected) {
    if (-not $source.Contains($branch)) { throw "Missing exact candidate $branch" }
}
if ($source -notmatch '\[switch\]\$Apply') { throw "Missing explicit -Apply gate." }
if ($source -notmatch '\$ConfirmRepository -cne \$Repository') { throw "Missing exact repo confirmation." }
if ($source -notmatch 'gh pr list --repo \$Repository --state open') { throw "Open PR preflight is required." }
if ($source -notmatch 'Unprotected') { throw "Protected branch check is required." }
if ($source -notmatch '\$branch\.commit\.sha -cne \$Sha') { throw "Expected SHA checks are required." }
if ($source -notmatch 'HTTP 404') { throw "Cleanup must verify deletion with an explicit not-found response." }
Write-Host "HookStorm duplicate branch cleanup checks passed."
