# 🍴 Fork Lens Protocol Repositories Guide

This guide will help you fork the main Lens Protocol repositories to your GitHub account (`github.com/ameerozigi`).

## 📋 Repositories to Fork

Based on the [Lens Protocol GitHub organization](https://github.com/lens-protocol), here are the main repositories you should fork:

1. **core** - The Lens Protocol (2.9k ⭐) - Main protocol implementation
2. **LIPs** - Lens Improvement Proposals (172 ⭐) - Open standards for Lens Protocol
3. **momoka** - Data Availability claims verification (259 ⭐)
4. **lens-sdk** - Official SDK to interact with Lens Protocol (253 ⭐)
5. **api-examples** - Code examples for Lens API (267 ⭐)
6. **lens-v3** - Lens Protocol V3 (36 ⭐)

## 🚀 Method 1: Fork via GitHub Web Interface (Easiest)

1. Visit each repository:
   - https://github.com/lens-protocol/core
   - https://github.com/lens-protocol/LIPs
   - https://github.com/lens-protocol/momoka
   - https://github.com/lens-protocol/lens-sdk
   - https://github.com/lens-protocol/api-examples
   - https://github.com/lens-protocol/lens-v3

2. Click the **"Fork"** button in the top-right corner
3. Select your account (`ameerozigi`) as the destination
4. Wait for the fork to complete

## 🔧 Method 2: Fork via GitHub CLI (Faster)

If you have GitHub CLI installed:

```bash
# Install GitHub CLI if you don't have it
# Windows: winget install GitHub.cli
# Mac: brew install gh
# Linux: sudo apt install gh

# Authenticate
gh auth login

# Fork repositories
gh repo fork lens-protocol/core --clone=false
gh repo fork lens-protocol/LIPs --clone=false
gh repo fork lens-protocol/momoka --clone=false
gh repo fork lens-protocol/lens-sdk --clone=false
gh repo fork lens-protocol/api-examples --clone=false
gh repo fork lens-protocol/lens-v3 --clone=false
```

## 🌐 Method 3: Fork via API (Automated)

You can use this PowerShell script to fork all repositories at once:

```powershell
# Set your GitHub token (create one at https://github.com/settings/tokens)
$token = "YOUR_GITHUB_TOKEN"
$headers = @{
    "Authorization" = "token $token"
    "Accept" = "application/vnd.github.v3+json"
}

$repos = @(
    "lens-protocol/core",
    "lens-protocol/LIPs",
    "lens-protocol/momoka",
    "lens-protocol/lens-sdk",
    "lens-protocol/api-examples",
    "lens-protocol/lens-v3"
)

foreach ($repo in $repos) {
    $url = "https://api.github.com/repos/$repo/forks"
    Write-Host "Forking $repo..."
    try {
        Invoke-RestMethod -Uri $url -Method Post -Headers $headers
        Write-Host "✓ Successfully forked $repo" -ForegroundColor Green
    } catch {
        Write-Host "✗ Failed to fork $repo: $_" -ForegroundColor Red
    }
    Start-Sleep -Seconds 2  # Rate limiting
}
```

## 📝 After Forking

1. **Star your forks** to show support
2. **Add topics** to your forks for better discoverability:
   - `lens-protocol`
   - `web3`
   - `blockchain`
   - `decentralized-social`
   - `social-graph`
   - `nft`

3. **Update README** (optional) - Add a note that it's your fork and what you're working on

4. **Set up upstream** for each repository:
```bash
git remote add upstream https://github.com/lens-protocol/[repo-name].git
git fetch upstream
```

## 🎨 Making Your Forks Look Attractive

1. **Pin Important Repositories** - Go to your GitHub profile and pin your Lens Protocol forks
2. **Add Descriptions** - Write clear descriptions for each repository
3. **Update Topics** - Add relevant topics to improve discoverability
4. **Create a Profile README** - Use the `github-profile-readme.md` I created for you

## 📌 Quick Links

- [Lens Protocol Organization](https://github.com/lens-protocol)
- [Lens Protocol Core](https://github.com/lens-protocol/core)
- [Lens SDK](https://github.com/lens-protocol/lens-sdk)
- [Lens API Examples](https://github.com/lens-protocol/api-examples)
- [Lens Protocol Website](https://lens.xyz)

---

**Note:** You can't fork an entire organization, but you can fork individual repositories. This guide helps you fork the most important ones!

