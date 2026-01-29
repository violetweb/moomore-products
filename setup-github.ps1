# Setup GitHub repository for moomore-products
# Run this script from the plugin directory in PowerShell:
#   cd "d:\dockers\wordpress-products\wp-content\plugins\moomore-products"
#   .\setup-github.ps1

$ErrorActionPreference = "Stop"

Write-Host "Setting up Git repository for moomore-products..." -ForegroundColor Cyan

# Initialize or reinitialize git
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Git repository initialized." -ForegroundColor Green
} else {
    git init
    Write-Host "Git repository already exists (reinitialized)." -ForegroundColor Green
}

# Set default branch to main (if not already)
git branch -M main 2>$null

# Add all files (respects .gitignore)
git add .
$status = git status --short
if ($status) {
    git commit -m "Initial commit: moomore-products WordPress plugin"
    Write-Host "Initial commit created." -ForegroundColor Green
} else {
    Write-Host "Nothing to commit (working tree clean or no changes)." -ForegroundColor Yellow
}

# Check for GitHub CLI
$gh = Get-Command gh -ErrorAction SilentlyContinue
if ($gh) {
    Write-Host "`nGitHub CLI (gh) found. Create repo on GitHub? (y/n): " -NoNewline
    $response = Read-Host
    if ($response -eq "y" -or $response -eq "Y") {
        gh repo create moomore-products --public --source=. --remote=origin --push
        Write-Host "Repository created and pushed to GitHub." -ForegroundColor Green
        exit 0
    }
}

# Manual instructions
Write-Host @"

Next steps - Create the repository on GitHub:

1. Go to https://github.com/new
2. Repository name: moomore-products (or your choice)
3. Choose Public, do NOT initialize with README (you already have files)
4. Click Create repository

5. Then run these commands in this directory (replace YOUR_USERNAME with your GitHub username):

   git remote add origin https://github.com/YOUR_USERNAME/moomore-products.git
   git push -u origin main

   Or with SSH:
   git remote add origin git@github.com:YOUR_USERNAME/moomore-products.git
   git push -u origin main

"@ -ForegroundColor Cyan
