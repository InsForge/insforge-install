# @insforge/install

A command-line tool for installing Insforge MCP (Model Context Protocol) servers across different AI clients.

## Features

- 🚀 Quick installation with a single command
- 🤖 Support for multiple AI clients (Claude, Cursor, Windsurf, etc.)
- 🔧 Interactive and non-interactive modes
- 🔑 Secure API key configuration
- 🎯 Automatic client detection and configuration

## Installation

You don't need to install this package globally. Use `npx` to run it directly:

```bash
npx @insforge/install
```

## Usage

### Interactive Installation

Simply run without any arguments for an interactive experience:

```bash
npx @insforge/install
```

### Quick Installation

Install for a specific client with your API key:

```bash
npx @insforge/install --client claude --api-key your-api-key-here
```

### Command Options

```bash
npx @insforge/install install [options]

Options:
  -c, --client <client>     Target AI client (claude, cursor, windsurf, etc.)
  -n, --name <name>         Server name (default: insforge)
  -k, --api-key <key>       Insforge API key
  -u, --base-url <url>      Insforge base URL (default: http://localhost:7130)
  -e, --env <key=value...>  Additional environment variables
  -f, --force               Force overwrite existing configuration
  -h, --help                Display help
```

### Uninstall

Remove Insforge MCP server from a client:

```bash
npx @insforge/install uninstall --client claude
```

### List Supported Clients

```bash
npx @insforge/install list
```

## Supported Clients

- **Claude Desktop** - Anthropic's Claude desktop application
- **Cursor IDE** - AI-powered code editor
- **Windsurf IDE** - Next-generation development environment
- **Cline** - VS Code extension for AI assistance
- **Witsy** - AI productivity assistant
- **Enconvo** - AI workflow automation
- **Zed Editor** - High-performance code editor
- **Replit** - Online IDE and hosting platform
- **Codeium** - AI code completion
- **Sourcegraph** - Code intelligence platform

## Examples

### Install with custom server name

```bash
npx @insforge/install --client cursor --name my-insforge-dev
```

### Install with custom environment variables

```bash
npx @insforge/install --client claude --env DB_HOST=localhost DB_PORT=5432
```

### Install for local development

```bash
npx @insforge/install --client windsurf --base-url http://localhost:7130 --api-key dev-key
```

## Configuration

The installer modifies the configuration files of your AI clients to add the Insforge MCP server. The exact location depends on your operating system and the client:

- **macOS**: `~/Library/Application Support/[Client]/`
- **Windows**: `%APPDATA%/[Client]/`
- **Linux**: `~/.config/[Client]/`

## Environment Variables

The Insforge MCP server supports the following environment variables:

- `INSFORGE_API_KEY` - Your Insforge API key (required)
- `INSFORGE_BASE_URL` - Base URL of your Insforge instance (default: http://localhost:7130)

## Troubleshooting

### Server already exists

If you get an error that the server already exists, use the `--force` flag:

```bash
npx @insforge/install --client claude --force
```

### Client not restarting

After installation, make sure to restart your AI client as instructed. Some clients require a full restart, while others just need a window reload.

### API Key not working

Ensure your API key is valid and has the necessary permissions. You can test it by making a request to your Insforge instance:

```bash
curl -H "x-api-key: your-api-key" http://localhost:7130/api/health
```

## Development

To contribute or modify this installer:

```bash
# Clone the repository
git clone https://github.com/insforge/insforge-install

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build the package
npm run build
```

## License

MIT © Insforge