# Contributing to @insforge/install

Thank you for your interest in contributing to the Insforge MCP installer! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please be respectful and constructive in all interactions.

## How to Contribute

### Reporting Issues

- Check existing issues before creating a new one
- Use clear, descriptive titles
- Include steps to reproduce bugs
- Specify your OS and Node.js version

### Submitting Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit with descriptive messages
6. Push to your fork
7. Open a Pull Request

### Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/insforge-install.git
cd insforge-install

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests
npm test

# Build the package
npm run build
```

## Adding New Client Support

To add support for a new AI client:

1. Add the client type to `src/types.ts`:
```typescript
export type SupportedClient = 
  | 'existing-clients'
  | 'your-new-client';
```

2. Add configuration in `src/clients/configs.ts`:
```typescript
export const clientConfigs: Record<string, ClientConfig> = {
  // ... existing configs
  'your-new-client': {
    name: 'your-new-client',
    displayName: 'Your New Client',
    configPath: getYourClientConfigPath,
    configFormat: 'json',
    mcpConfigKey: 'path.to.mcp.servers',
    requiresRestart: true,
    instructions: 'Restart Your Client after installation'
  }
};
```

3. Add path resolution in `src/utils/paths.ts`
4. Add tests for the new client
5. Update documentation

## Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Test on multiple platforms if possible

## Code Style

- Follow existing code style
- Use TypeScript for type safety
- Run `npm run lint` and `npm run format`

## Documentation

- Update README.md for user-facing changes
- Add JSDoc comments for new functions
- Include examples for new features

## Release Process

Maintainers will handle releases following semantic versioning:
- PATCH: Bug fixes
- MINOR: New features (backward compatible)
- MAJOR: Breaking changes

## Questions?

Feel free to open an issue for questions or discussions!