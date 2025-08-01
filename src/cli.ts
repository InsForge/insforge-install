#!/usr/bin/env node

import { program } from 'commander';
import prompts from 'prompts';
import chalk from 'chalk';
import { InsforgeInstaller } from './installer.js';
import { InstallOptions, SupportedClient } from './types.js';
import { clientConfigs } from './clients/configs.js';

const SUPPORTED_CLIENTS = Object.keys(clientConfigs) as SupportedClient[];

program
  .name('insforge-install')
  .description('Install Insforge MCP server for AI clients')
  .version('0.2.0');

program
  .command('install')
  .description('Install Insforge MCP server')
  .option('-c, --client <client>', 'Target AI client')
  .option('-n, --name <name>', 'Server name (default: insforge)')
  .option('-k, --api-key <key>', 'Insforge API key')
  .option('-u, --base-url <url>', 'Insforge base URL (default: http://localhost:7130)')
  .option('-e, --env <key=value...>', 'Additional environment variables')
  .option('-f, --force', 'Force overwrite existing configuration')
  .action(async (options) => {
    try {
      // Interactive mode if client not specified
      if (!options.client) {
        const response = await prompts({
          type: 'select',
          name: 'client',
          message: 'Select your AI client:',
          choices: SUPPORTED_CLIENTS.map(client => ({
            title: clientConfigs[client].displayName,
            value: client
          }))
        });

        if (!response.client) {
          console.log(chalk.yellow('Installation cancelled'));
          process.exit(0);
        }

        options.client = response.client;
      }

      // Validate client
      if (!SUPPORTED_CLIENTS.includes(options.client)) {
        console.error(chalk.red(`Error: Unsupported client "${options.client}"`));
        console.log(`Supported clients: ${SUPPORTED_CLIENTS.join(', ')}`);
        process.exit(1);
      }

      // Interactive API key input if not provided
      if (!options.apiKey) {
        const response = await prompts({
          type: 'password',
          name: 'apiKey',
          message: 'Enter your Insforge API key (optional):'
        });
        
        if (response.apiKey) {
          options.apiKey = response.apiKey;
        }
      }

      // Parse environment variables
      const env: Record<string, string> = {};
      if (options.env) {
        const envArray = Array.isArray(options.env) ? options.env : [options.env];
        for (const envVar of envArray) {
          const [key, value] = envVar.split('=');
          if (key && value) {
            env[key] = value;
          }
        }
      }

      const installOptions: InstallOptions = {
        client: options.client,
        serverName: options.name,
        apiKey: options.apiKey,
        baseUrl: options.baseUrl,
        env,
        force: options.force
      };

      const installer = new InsforgeInstaller(installOptions);
      await installer.install();

    } catch (error) {
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program
  .command('uninstall')
  .description('Uninstall Insforge MCP server')
  .option('-c, --client <client>', 'Target AI client')
  .option('-n, --name <name>', 'Server name (default: insforge)')
  .action(async (options) => {
    try {
      // Interactive mode if client not specified
      if (!options.client) {
        const response = await prompts({
          type: 'select',
          name: 'client',
          message: 'Select your AI client:',
          choices: SUPPORTED_CLIENTS.map(client => ({
            title: clientConfigs[client].displayName,
            value: client
          }))
        });

        if (!response.client) {
          console.log(chalk.yellow('Uninstallation cancelled'));
          process.exit(0);
        }

        options.client = response.client;
      }

      const installOptions: InstallOptions = {
        client: options.client,
        serverName: options.name
      };

      const installer = new InsforgeInstaller(installOptions);
      await installer.uninstall();

    } catch (error) {
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program
  .command('list')
  .description('List supported AI clients')
  .action(() => {
    console.log(chalk.bold('Supported AI clients:'));
    console.log();
    
    for (const [key, config] of Object.entries(clientConfigs)) {
      console.log(`  ${chalk.cyan(key.padEnd(12))} - ${config.displayName}`);
    }
  });

// Quick install command (npx @insforge/install)
// If no command is specified but options are provided, assume 'install'
const args = process.argv.slice(2);
const hasCommand = args.length > 0 && ['install', 'uninstall', 'list'].includes(args[0]);

if (!hasCommand && (args.length === 0 || args[0].startsWith('-'))) {
  // Insert 'install' command before any options
  process.argv.splice(2, 0, 'install');
}

program.parse();