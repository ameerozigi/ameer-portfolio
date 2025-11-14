# 🍴 Fork Farcaster Repositories Guide

This guide will help you fork the main Farcaster repositories to your GitHub account (`github.com/ameerozigi`).

## 📋 Repositories to Fork

Based on the [Farcaster GitHub organization](https://github.com/farcasterxyz), here are the main repositories you should fork:

1. **protocol** - Specification of the Farcaster Protocol (2.2k ⭐)
2. **contracts** - Implementation of the Farcaster contracts (408 ⭐)
3. **hub-monorepo** - Farcaster Hub implementation (821 ⭐)
4. **docs** - Farcaster documentation website (114 ⭐)
5. **miniapps** - Farcaster Mini Apps (420 ⭐)
6. **auth-monorepo** - Farcaster Auth monorepo (46 ⭐)

## 🚀 Method 1: Fork via GitHub Web Interface (Easiest)

1. Visit each repository:
   - https://github.com/farcasterxyz/protocol
   - https://github.com/farcasterxyz/contracts
   - https://github.com/farcasterxyz/hub-monorepo
   - https://github.com/farcasterxyz/docs
   - https://github.com/farcasterxyz/miniapps
   - https://github.com/farcasterxyz/auth-monorepo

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
gh repo fork farcasterxyz/protocol --clone=false
gh repo fork farcasterxyz/contracts --clone=false
gh repo fork farcasterxyz/hub-monorepo --clone=false
gh repo fork farcasterxyz/docs --clone=false
gh repo fork farcasterxyz/miniapps --clone=false
gh repo fork farcasterxyz/auth-monorepo --clone=false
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
    "farcasterxyz/protocol",
    "farcasterxyz/contracts",
    "farcasterxyz/hub-monorepo",
    "farcasterxyz/docs",
    "farcasterxyz/miniapps",
    "farcasterxyz/auth-monorepo"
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
   - `farcaster`
   - `web3`
   - `blockchain`
   - `decentralized-social`
   - `protocol`

3. **Update README** (optional) - Add a note that it's your fork and what you're working on

4. **Set up upstream** for each repository:
```bash
git remote add upstream https://github.com/farcasterxyz/[repo-name].git
git fetch upstream
```

## 🎨 Making Your Forks Look Attractive

1. **Pin Important Repositories** - Go to your GitHub profile and pin your Farcaster forks
2. **Add Descriptions** - Write clear descriptions for each repository
3. **Update Topics** - Add relevant topics to improve discoverability
4. **Create a Profile README** - Use the `github-profile-readme.md` I created for you

## 📌 Quick Links

- [Farcaster Organization](https://github.com/farcasterxyz)
- [Farcaster Protocol](https://github.com/farcasterxyz/protocol)
- [Farcaster Contracts](https://github.com/farcasterxyz/contracts)
- [Farcaster Hub](https://github.com/farcasterxyz/hub-monorepo)
- [Farcaster Docs](https://github.com/farcasterxyz/docs)

---

**Note:** You can't fork an entire organization, but you can fork individual repositories. This guide helps you fork the most important ones!

