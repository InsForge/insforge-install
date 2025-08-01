import { ClientConfig } from '../types.js';
import { 
  getClaudeConfigPath, 
  getCursorConfigPath, 
  getWindsurfConfigPath, 
  getClineConfigPath 
} from '../utils/paths.js';

export const clientConfigs: Record<string, ClientConfig> = {
  claude: {
    name: 'claude',
    displayName: 'Claude Desktop',
    configPath: getClaudeConfigPath,
    configFormat: 'json',
    mcpConfigKey: 'mcpServers',
    requiresRestart: true,
    instructions: 'Restart Claude Desktop after installation'
  },
  cursor: {
    name: 'cursor',
    displayName: 'Cursor IDE',
    configPath: getCursorConfigPath,
    configFormat: 'json',
    mcpConfigKey: 'mcp.servers',
    requiresRestart: true,
    instructions: 'Restart Cursor IDE after installation'
  },
  windsurf: {
    name: 'windsurf',
    displayName: 'Windsurf IDE',
    configPath: getWindsurfConfigPath,
    configFormat: 'json',
    mcpConfigKey: 'servers',
    requiresRestart: true,
    instructions: 'Restart Windsurf IDE after installation'
  },
  cline: {
    name: 'cline',
    displayName: 'Cline VS Code Extension',
    configPath: getClineConfigPath,
    configFormat: 'json',
    mcpConfigKey: 'cline.mcpServers',
    requiresRestart: false,
    instructions: 'Reload VS Code window (Cmd+R / Ctrl+R) after installation'
  },
  witsy: {
    name: 'witsy',
    displayName: 'Witsy',
    configPath: () => '~/.witsy/config.json',
    configFormat: 'json',
    mcpConfigKey: 'mcpServers',
    requiresRestart: true,
    instructions: 'Restart Witsy after installation'
  },
  enconvo: {
    name: 'enconvo',
    displayName: 'Enconvo',
    configPath: () => '~/.enconvo/config.json',
    configFormat: 'json',
    mcpConfigKey: 'mcpServers',
    requiresRestart: true,
    instructions: 'Restart Enconvo after installation'
  },
  zed: {
    name: 'zed',
    displayName: 'Zed Editor',
    configPath: () => '~/.config/zed/settings.json',
    configFormat: 'json',
    mcpConfigKey: 'language_models.mcp_servers',
    requiresRestart: true,
    instructions: 'Restart Zed Editor after installation'
  },
  replit: {
    name: 'replit',
    displayName: 'Replit',
    configPath: () => '~/.replit/mcp_config.json',
    configFormat: 'json',
    mcpConfigKey: 'servers',
    requiresRestart: false,
    instructions: 'Configuration will be applied immediately'
  },
  codeium: {
    name: 'codeium',
    displayName: 'Codeium',
    configPath: () => '~/.codeium/config.json',
    configFormat: 'json',
    mcpConfigKey: 'mcpServers',
    requiresRestart: true,
    instructions: 'Restart your IDE with Codeium extension'
  },
  sourcegraph: {
    name: 'sourcegraph',
    displayName: 'Sourcegraph',
    configPath: () => '~/.sourcegraph/config.json',
    configFormat: 'json',
    mcpConfigKey: 'cody.mcp.servers',
    requiresRestart: true,
    instructions: 'Restart Sourcegraph Cody after installation'
  }
};