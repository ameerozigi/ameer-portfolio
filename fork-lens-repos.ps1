# Lens Protocol Repository Forking Script
# This script forks the main Lens Protocol repositories to your GitHub account

Write-Host "🍴 Lens Protocol Repository Forking Script" -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

# Check if GitHub CLI is installed
$ghInstalled = Get-Command gh -ErrorAction SilentlyContinue

if (-not $ghInstalled) {
    Write-Host "⚠️  GitHub CLI (gh) is not installed." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please install it first:" -ForegroundColor Yellow
    Write-Host "  Windows: winget install GitHub.cli" -ForegroundColor White
    Write-Host "  Or download from: https://cli.github.com/" -ForegroundColor White
    Write-Host ""
    Write-Host "Alternatively, you can fork manually via GitHub web interface." -ForegroundColor Yellow
    Write-Host "See fork-lens-repos.md for instructions." -ForegroundColor Yellow
    exit 1
}

# Check if authenticated
Write-Host "Checking GitHub authentication..." -ForegroundColor Yellow
$authStatus = gh auth status 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Not authenticated with GitHub CLI." -ForegroundColor Red
    Write-Host ""
    Write-Host "Please run: gh auth login" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Authenticated with GitHub" -ForegroundColor Green
Write-Host ""

# List of repositories to fork
$repos = @(
    @{name="core"; desc="Lens Protocol Core Implementation"},
    @{name="LIPs"; desc="Lens Improvement Proposals"},
    @{name="momoka"; desc="Data Availability Claims Verification"},
    @{name="lens-sdk"; desc="Official Lens Protocol SDK"},
    @{name="api-examples"; desc="Lens API Code Examples"},
    @{name="lens-v3"; desc="Lens Protocol V3"}
)

Write-Host "Repositories to fork:" -ForegroundColor Cyan
foreach ($repo in $repos) {
    Write-Host "  • $($repo.name) - $($repo.desc)" -ForegroundColor White
}
Write-Host ""

$confirm = Read-Host "Do you want to proceed? (y/n)"
if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Starting fork process..." -ForegroundColor Cyan
Write-Host ""

$successCount = 0
$failCount = 0

foreach ($repo in $repos) {
    $repoName = $repo.name
    $fullRepo = "lens-protocol/$repoName"
    
    Write-Host "[$($repos.IndexOf($repo) + 1)/$($repos.Count)] Forking $fullRepo..." -ForegroundColor Yellow
    
    # Check if already forked
    $checkFork = gh repo view "ameerozigi/$repoName" --json name -q .name 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  ⚠️  Already forked: ameerozigi/$repoName" -ForegroundColor Yellow
        $successCount++
        continue
    }
    
    # Fork the repository
    $forkResult = gh repo fork $fullRepo --clone=false 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  ✓ Successfully forked: ameerozigi/$repoName" -ForegroundColor Green
        $successCount++
    } else {
        Write-Host "  ✗ Failed to fork: $fullRepo" -ForegroundColor Red
        Write-Host "    Error: $forkResult" -ForegroundColor Red
        $failCount++
    }
    
    # Rate limiting - wait 2 seconds between forks
    if ($repos.IndexOf($repo) -lt $repos.Count - 1) {
        Start-Sleep -Seconds 2
    }
}

Write-Host ""
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Fork Summary:" -ForegroundColor Cyan
Write-Host "  ✓ Successful: $successCount" -ForegroundColor Green
Write-Host "  ✗ Failed: $failCount" -ForegroundColor $(if ($failCount -gt 0) { "Red" } else { "Green" })
Write-Host ""

if ($successCount -gt 0) {
    Write-Host "🎉 Great! Your forks are available at:" -ForegroundColor Green
    Write-Host "   https://github.com/ameerozigi" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "  1. Visit your GitHub profile and pin your favorite forks" -ForegroundColor White
    Write-Host "  2. Add topics to your forks for better discoverability" -ForegroundColor White
    Write-Host "  3. Set up the profile README (see setup-profile-readme.md)" -ForegroundColor White
}

