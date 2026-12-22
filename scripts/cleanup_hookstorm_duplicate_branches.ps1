[CmdletBinding()]
param(
    [switch]$Apply,
    [string]$ConfirmRepository
)

$ErrorActionPreference = "Stop"
$Repository = "blvxx/HookStorm"
$ApiPrefix = "repos/$Repository"

# The reviewed four duplicate refs only. Every keep/candidate SHA is verified.
$Pairs = @(
    @{ Keep = "feat/baseline-config-fingerprints"; KeepSha = "cfa244fd4ef31a990ba26fbfe55d7effa5de9ce6"; Delete = "feat/baseline-config-fingerprints-after-pr19"; DeleteSha = "cfa244fd4ef31a990ba26fbfe55d7effa5de9ce6" },
    @{ Keep = "feat/first-public-alpha-release"; KeepSha = "7bdf6ca9389606177f32713e1db74adb0a137f57"; Delete = "feat/first-public-alpha-release-after-pr20"; DeleteSha = "7bdf6ca9389606177f32713e1db74adb0a137f57" },
    @{ Keep = "feat/secure-remote-transport-and-response-caps"; KeepSha = "07e1a7cc1b1fc2f898dc20eab19c844260aaca0b"; Delete = "feat/secure-remote-transport-after-alpha"; DeleteSha = "07e1a7cc1b1fc2f898dc20eab19c844260aaca0b" },
    @{ Keep = "phase-3/evidence-correlation-graph-final"; KeepSha = "b22375cbbdae928f268bd3143c2091988683fa33"; Delete = "phase-3/evidence-correlation-graph-ci"; DeleteSha = "b22375cbbdae928f268bd3143c2091988683fa33" }
)

function Get-GhJson([string]$Endpoint) {
    $result = & gh api $Endpoint 2>&1
    if ($LASTEXITCODE -ne 0) { throw "GitHub API read failed: $($result -join ' ')" }
    return (($result -join [Environment]::NewLine) | ConvertFrom-Json)
}

function Get-Branch([string]$Name) {
    $encoded = [Uri]::EscapeDataString($Name)
    return (Get-GhJson "$ApiPrefix/branches/$encoded")
}

function Get-OpenPullRequests {
    $result = & gh pr list --repo $Repository --state open --limit 1000 --json number,headRefName,baseRefName 2>&1
    if ($LASTEXITCODE -ne 0) { throw "Could not enumerate open PRs: $($result -join ' ')" }
    $parsed = ($result -join [Environment]::NewLine) | ConvertFrom-Json
    return ,@($parsed)
}

function Assert-ExpectedBranch([string]$Name, [string]$Sha, [switch]$Unprotected) {
    $branch = Get-Branch $Name
    if ($branch.name -cne $Name) { throw "Branch identity mismatch: $Name" }
    if ($branch.commit.sha -cne $Sha) { throw "Branch $Name moved. Expected $Sha, found $($branch.commit.sha)." }
    if ($Unprotected -and $branch.protected -ne $false) { throw "Branch $Name is protected or protection status is unknown." }
    return $branch
}

try {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw "GitHub CLI was not found. Install gh and run gh auth login." }
    & gh auth status *> $null
    if ($LASTEXITCODE -ne 0) { throw "GitHub CLI is not authenticated. Run gh auth login." }

    $repo = Get-GhJson $ApiPrefix
    if ($repo.full_name -cne $Repository -or $repo.private -ne $false -or
        $repo.visibility -cne "public" -or $repo.default_branch -cne "main") {
        throw "HookStorm is not confirmed public with main as its default branch."
    }

    $openPRs = @(Get-OpenPullRequests)
    $openRefs = @{}
    foreach ($pr in $openPRs) {
        if ($pr.headRefName) { $openRefs[$pr.headRefName] = "PR #$($pr.number) head" }
        if ($pr.baseRefName) { $openRefs[$pr.baseRefName] = "PR #$($pr.number) base" }
    }

    # Validate all four pairs before any deletion.
    foreach ($pair in $Pairs) {
        if ($openRefs.ContainsKey($pair.Delete)) {
            throw "Candidate $($pair.Delete) is used as $($openRefs[$pair.Delete])."
        }
        $keep = Assert-ExpectedBranch $pair.Keep $pair.KeepSha
        $candidate = Assert-ExpectedBranch $pair.Delete $pair.DeleteSha -Unprotected
        if ($keep.commit.sha -cne $candidate.commit.sha) {
            throw "Keep/candidate tips no longer match for $($pair.Delete)."
        }
    }

    Write-Host "Repository: $Repository (public; main default branch)"
    Write-Host "Open PRs inspected: $($openPRs.Count)"
    foreach ($pair in $Pairs) {
        Write-Host "KEEP   $($pair.Keep)"
        Write-Host "DELETE $($pair.Delete) [$($pair.DeleteSha)]"
    }

    if (-not $Apply) {
        Write-Host "DRY RUN ONLY: no refs changed. Review the four candidates."
        Write-Host "To apply: -Apply -ConfirmRepository blvxx/HookStorm"
        exit 0
    }

    if ($ConfirmRepository -cne $Repository) {
        throw "Apply requires exact confirmation: -ConfirmRepository blvxx/HookStorm"
    }

    foreach ($pair in $Pairs) {
        # Re-read both refs immediately before each deletion.
        [void](Assert-ExpectedBranch $pair.Keep $pair.KeepSha)
        [void](Assert-ExpectedBranch $pair.Delete $pair.DeleteSha -Unprotected)
        $encoded = [Uri]::EscapeDataString($pair.Delete)
        $endpoint = "$ApiPrefix/git/refs/heads/$encoded"
        $result = & gh api --method DELETE $endpoint 2>&1
        if ($LASTEXITCODE -ne 0) { throw "Delete failed for $($pair.Delete): $($result -join ' ')" }

        $verify = & gh api "$ApiPrefix/branches/$encoded" 2>&1
        if ($LASTEXITCODE -eq 0) {
            throw "Deletion could not be verified; $($pair.Delete) still exists."
        }
        $verifyText = $verify -join [Environment]::NewLine
        if ($verifyText -notmatch '(?i)HTTP 404|404 Not Found') {
            throw "Branch absence was not confirmed with HTTP 404 for $($pair.Delete): $verifyText"
        }
        Write-Host "DELETED and verified: $($pair.Delete)"
    }

    Write-Host "Completed: exactly four duplicate refs deleted and verified absent."
    exit 0
}
catch {
    Write-Error $_
    exit 1
}
