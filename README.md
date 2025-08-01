# @insforge/install

CLI tool for installing Insforge MCP servers across different AI clients.

## Installation & Usage

```bash
# Interactive mode (will prompt for API key)
npx @insforge/install

# Quick install with required API key
npx @insforge/install --client claude --api-key YOUR_API_KEY

# With custom base URL (API key still required)
npx @insforge/install --client cursor --api-key YOUR_API_KEY --base-url http://localhost:7130

# Uninstall
npx @insforge/install uninstall --client claude
```

## Required Configuration

- **API Key** (required): Your Insforge API key for authentication
- **Base URL** (optional): Defaults to `http://localhost:7130`

## Supported Clients

- **claude** - Claude Desktop
- **cursor** - Cursor IDE
- **windsurf** - Windsurf IDE  
- **cline** - Cline VS Code Extension
- **zed** - Zed Editor
- **replit** - Replit
- **codeium** - Codeium
- **sourcegraph** - Sourcegraph Cody
- **witsy** - Witsy
- **enconvo** - Enconvo

## Options

```
--client <client>     Target AI client
--api-key <key>       Insforge API key
--base-url <url>      Insforge base URL (default: http://localhost:7130)
--name <name>         Server name (default: insforge)
--force               Overwrite existing configuration
```

## Examples

See the [examples](./examples) directory for programmatic usage.

## License

MIT