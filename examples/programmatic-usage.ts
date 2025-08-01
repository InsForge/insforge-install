import { InsforgeInstaller } from '@insforge/install';

async function installForClaude() {
  // API key is required for Insforge
  const apiKey = process.env.INSFORGE_API_KEY;
  if (!apiKey) {
    console.error('Error: INSFORGE_API_KEY environment variable is required');
    process.exit(1);
  }

  const installer = new InsforgeInstaller({
    client: 'claude',
    apiKey: apiKey,
    baseUrl: 'http://localhost:7130', // optional, defaults to this value
    serverName: 'insforge-dev'
  });

  try {
    await installer.install();
    console.log('Successfully installed Insforge MCP server for Claude!');
  } catch (error) {
    console.error('Installation failed:', error);
  }
}

async function installForMultipleClients() {
  const clients = ['claude', 'cursor', 'windsurf'] as const;
  const apiKey = process.env.INSFORGE_API_KEY;

  for (const client of clients) {
    const installer = new InsforgeInstaller({
      client,
      apiKey,
      force: true // Overwrite if exists
    });

    try {
      await installer.install();
      console.log(`✓ Installed for ${client}`);
    } catch (error) {
      console.error(`✗ Failed to install for ${client}:`, error);
    }
  }
}

// Run the examples
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('Installing Insforge MCP server...\n');
  await installForClaude();
  
  console.log('\nInstalling for multiple clients...\n');
  await installForMultipleClients();
}