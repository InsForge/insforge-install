# GitHub Actions Setup

## Workflows

### 1. Auto Version Bump (`version-bump.yml`)
- Triggers on push to main when source files change
- Automatically bumps patch version
- Creates commit with new version

### 2. Publish to NPM (`publish.yml`)
- Triggers on push to main
- Checks if version changed
- Publishes to npm if new version
- Creates GitHub release

## Setup Required

1. Add NPM token to GitHub secrets:
   - Go to: https://github.com/InsForge/insforge-install/settings/secrets/actions
   - Click "New repository secret"
   - Name: `NPM_TOKEN`
   - Value: Your npm automation token

2. Get NPM token:
   - Login to https://npmjs.com
   - Go to Access Tokens
   - Generate new token → Automation
   - Copy the token

## Manual Version Bump

If you prefer manual control:
```bash
npm version patch  # or minor, major
git push --follow-tags
```

The GitHub Action will then automatically publish to npm.