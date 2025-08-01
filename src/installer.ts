import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { homedir } from 'os';
import chalk from 'chalk';
import ora from 'ora';
import { InstallOptions, MCPServerConfig } from './types.js';
import { clientConfigs } from './clients/configs.js';

export class InsforgeInstaller {
  private options: InstallOptions;

  constructor(options: InstallOptions) {
    this.options = options;
  }

  async install(): Promise<void> {
    const spinner = ora('Installing Insforge MCP server...').start();

    try {
      // Get client configuration
      const clientConfig = clientConfigs[this.options.client];
      if (!clientConfig) {
        throw new Error(`Unsupported client: ${this.options.client}`);
      }

      // Get config file path
      const configPath = typeof clientConfig.configPath === 'function' 
        ? clientConfig.configPath() 
        : clientConfig.configPath;
      
      const resolvedPath = this.resolvePath(configPath);

      // Ensure config directory exists
      const configDir = dirname(resolvedPath);
      if (!existsSync(configDir)) {
        mkdirSync(configDir, { recursive: true });
      }

      // Read existing config or create new one
      let config: any = {};
      if (existsSync(resolvedPath)) {
        try {
          const content = readFileSync(resolvedPath, 'utf-8');
          config = JSON.parse(content);
        } catch (error) {
          spinner.warn('Failed to parse existing config, creating new one');
          config = {};
        }
      }

      // Prepare MCP server configuration
      const serverName = this.options.serverName || 'insforge';
      const mcpConfig: MCPServerConfig = {
        command: 'npx',
        args: ['-y', '@insforge/insforge-mcp'],
        env: {
          INSFORGE_API_KEY: this.options.apiKey || '',
          INSFORGE_BASE_URL: this.options.baseUrl || 'http://localhost:7130',
          ...this.options.env
        }
      };

      // Navigate to the correct config key
      const keyPath = clientConfig.mcpConfigKey.split('.');
      let configSection = config;
      
      // Create nested structure if needed
      for (let i = 0; i < keyPath.length - 1; i++) {
        if (!configSection[keyPath[i]]) {
          configSection[keyPath[i]] = {};
        }
        configSection = configSection[keyPath[i]];
      }

      const finalKey = keyPath[keyPath.length - 1];
      
      // Initialize servers object if it doesn't exist
      if (!configSection[finalKey]) {
        configSection[finalKey] = {};
      }

      // Check if server already exists
      if (configSection[finalKey][serverName] && !this.options.force) {
        spinner.fail(`Server "${serverName}" already exists. Use --force to overwrite.`);
        return;
      }

      // Add the server configuration
      configSection[finalKey][serverName] = mcpConfig;

      // Write the updated config
      writeFileSync(resolvedPath, JSON.stringify(config, null, 2));

      spinner.succeed(`Successfully installed Insforge MCP server for ${clientConfig.displayName}`);
      
      console.log('\n' + chalk.green('✓') + ' Installation complete!');
      console.log('\nServer configuration:');
      console.log(chalk.gray('  Name: ') + chalk.cyan(serverName));
      console.log(chalk.gray('  Client: ') + chalk.cyan(clientConfig.displayName));
      console.log(chalk.gray('  Config: ') + chalk.dim(resolvedPath));
      
      if (this.options.apiKey) {
        console.log(chalk.gray('  API Key: ') + chalk.dim('***' + this.options.apiKey.slice(-4)));
      }
      
      if (clientConfig.instructions) {
        console.log('\n' + chalk.yellow('ℹ') + ' ' + chalk.bold('Next steps:'));
        console.log('  ' + clientConfig.instructions);
      }

      if (!this.options.apiKey) {
        console.log('\n' + chalk.red('⚠') + ' ' + chalk.bold('Important:'));
        console.log('  No API key provided. The MCP server will NOT work without an API key.');
        console.log('  You must either:');
        console.log('    1. Set INSFORGE_API_KEY environment variable');
        console.log('    2. Update the configuration manually with your API key');
        console.log('\n  Get your API key from your Insforge dashboard.');
      }

    } catch (error) {
      spinner.fail('Installation failed');
      throw error;
    }
  }

  private resolvePath(path: string): string {
    if (path.startsWith('~')) {
      return join(homedir(), path.slice(1));
    }
    return resolve(path);
  }

  async uninstall(): Promise<void> {
    const spinner = ora('Uninstalling Insforge MCP server...').start();

    try {
      const clientConfig = clientConfigs[this.options.client];
      if (!clientConfig) {
        throw new Error(`Unsupported client: ${this.options.client}`);
      }

      const configPath = typeof clientConfig.configPath === 'function' 
        ? clientConfig.configPath() 
        : clientConfig.configPath;
      
      const resolvedPath = this.resolvePath(configPath);

      if (!existsSync(resolvedPath)) {
        spinner.fail('Configuration file not found');
        return;
      }

      const content = readFileSync(resolvedPath, 'utf-8');
      const config = JSON.parse(content);

      // Navigate to the correct config key
      const keyPath = clientConfig.mcpConfigKey.split('.');
      let configSection = config;
      
      for (let i = 0; i < keyPath.length - 1; i++) {
        if (!configSection[keyPath[i]]) {
          spinner.fail('MCP configuration not found');
          return;
        }
        configSection = configSection[keyPath[i]];
      }

      const finalKey = keyPath[keyPath.length - 1];
      const serverName = this.options.serverName || 'insforge';

      if (!configSection[finalKey] || !configSection[finalKey][serverName]) {
        spinner.fail(`Server "${serverName}" not found in configuration`);
        return;
      }

      // Remove the server
      delete configSection[finalKey][serverName];

      // Clean up empty objects
      if (Object.keys(configSection[finalKey]).length === 0) {
        delete configSection[finalKey];
      }

      // Write the updated config
      writeFileSync(resolvedPath, JSON.stringify(config, null, 2));

      spinner.succeed(`Successfully uninstalled Insforge MCP server from ${clientConfig.displayName}`);
      
      if (clientConfig.instructions) {
        console.log('\n' + chalk.yellow('ℹ') + ' ' + clientConfig.instructions);
      }

    } catch (error) {
      spinner.fail('Uninstallation failed');
      throw error;
    }
  }
}