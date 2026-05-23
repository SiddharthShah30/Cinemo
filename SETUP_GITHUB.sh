#!/bin/bash
# Quick GitHub Setup Script
# This helps you push your code to GitHub

clear

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║         CINEMO - GitHub Setup for Deployment                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Error: Git not installed!"
    echo ""
    echo "Install from: https://git-scm.com/download"
    echo ""
    exit 1
fi

echo "✅ Git ready"
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Username required"
    exit 1
fi

echo ""
echo "✅ Setting up GitHub repository..."
echo ""

# Initialize git repo
git init
echo "✅ Initialized Git repository"

# Configure git
git config user.name "Cinemo Developer"
git config user.email "you@example.com"
echo "✅ Git configured"

# Add all files
git add .
echo "✅ Added all files"

# Create initial commit
git commit -m "Initial Cinemo commit - streaming app ready to deploy"
echo "✅ Committed files"

# Add remote
git remote add origin https://github.com/$GITHUB_USER/cinemo.git
echo "✅ Added GitHub remote"

# Set main branch
git branch -M main
echo "✅ Set main branch"

# Push to GitHub
echo ""
echo "⏳ Pushing to GitHub..."
echo "Instructions:"
echo "   1. Enter your GitHub username"
echo "   2. Use your Personal Access Token as password"
echo "   3. Create one: https://github.com/settings/tokens"
echo ""
git push -u origin main

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Push failed!"
    echo ""
    echo "Possible fixes:"
    echo "   1. Check internet connection"
    echo "   2. Verify GitHub username is correct"
    echo "   3. Create Personal Access Token: https://github.com/settings/tokens"
    echo "   4. Use token as password"
    echo ""
    exit 1
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                    ✅ SUCCESS!                                 ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "Your code is now on GitHub!"
echo ""
echo "Repository URL:"
echo "   https://github.com/$GITHUB_USER/cinemo"
echo ""
echo "Next steps:"
echo "   1. Visit https://vercel.com"
echo "   2. Sign up with GitHub"
echo "   3. Import this repository"
echo "   4. Deploy!"
echo ""
echo "For detailed instructions, see: DEPLOY_NOW.md"
echo ""
