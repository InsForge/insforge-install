# GitHub Repository Setup Guide

## 1. Create Repository on GitHub

1. Go to https://github.com/new (or click "New repository" on GitHub)
2. Repository settings:
   - **Owner**: Choose your organization (e.g., `insforge`)
   - **Repository name**: `insforge-install`
   - **Description**: "CLI tool for installing Insforge MCP servers across AI clients"
   - **Visibility**: Public
   - **DO NOT** initialize with README, .gitignore, or license (we already have them)

## 2. Push to GitHub

After creating the empty repository, run these commands in your terminal:

```bash
# Add the remote origin (replace with your actual repository URL)
git remote add origin https://github.com/insforge/insforge-install.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 3. Configure Repository Settings

### Enable GitHub Pages (for documentation)
1. Go to Settings → Pages
2. Source: Deploy from a branch
3. Branch: main, folder: /docs (if you add docs later)

### Set up branch protection
1. Go to Settings → Branches
2. Add rule for `main` branch:
   - Require pull request reviews
   - Dismiss stale pull request approvals
   - Require status checks to pass
   - Include administrators

### Add repository secrets for NPM publishing
1. Go to Settings → Secrets and variables → Actions
2. Add new repository secret:
   - Name: `NPM_TOKEN`
   - Value: Your NPM automation token

## 4. Get NPM Token

1. Login to npmjs.com
2. Click your profile → Access Tokens
3. Generate New Token → Automation
4. Copy the token and add it to GitHub secrets

## 5. Configure npm Package

Make sure you're logged in to npm:
```bash
npm login
```

Update package.json if needed:
```json
{
  "name": "@insforge/insforge-install",
  "publishConfig": {
    "access": "public"
  }
}
```

## 6. First Release

To create your first release:

```bash
# Make sure everything is committed
git add .
git commit -m "Prepare for initial release"

# Create and push a tag
git tag -a v0.0.1 -m "Initial release"
git push origin v0.0.1
```

This will trigger the GitHub Actions workflow to:
- Run tests
- Build the package
- Publish to npm
- Create a GitHub release

## 7. Repository Topics

Add topics to help discovery:
- `mcp`
- `model-context-protocol`
- `ai`
- `cli`
- `insforge`
- `backend-as-a-service`

## 8. Create Issues for Tracking

Consider creating these initial issues:
- [ ] Add more AI client support
- [ ] Add configuration validation
- [ ] Create interactive configuration editor
- [ ] Add update notifications
- [ ] Support for custom MCP server paths

## Quick Commands Summary

```bash
# Clone (after setup)
git clone https://github.com/insforge/insforge-install.git

# Development
npm install
npm run dev

# Testing
npm test
npm run lint

# Release (maintainers only)
npm version patch  # or minor, major
git push --follow-tags
```