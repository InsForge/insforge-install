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
  roocode: {
    name: 'roocode',
    displayName: 'Roo-Code VS Code Extension',
    configPath: getClineConfigPath, // Same as Cline since it's a fork
    configFormat: 'json',
    mcpConfigKey: 'roo-code.mcpServers',
    requiresRestart: false,
    instructions: 'Reload VS Code window (Cmd+R / Ctrl+R) after installation'
  }
};