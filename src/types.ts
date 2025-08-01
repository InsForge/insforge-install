export type SupportedClient = 
  | 'claude'
  | 'cursor' 
  | 'windsurf'
  | 'cline'
  | 'roocode';

export interface InstallOptions {
  client: SupportedClient;
  serverName?: string;
  env?: Record<string, string>;
  apiKey?: string;
  baseUrl?: string;
  force?: boolean;
}

export interface ClientConfig {
  name: string;
  displayName: string;
  configPath: string | (() => string);
  configFormat: 'json' | 'toml' | 'yaml';
  mcpConfigKey: string;
  requiresRestart: boolean;
  instructions?: string;
}

export interface MCPServerConfig {
  command: string;
  args: string[];
  env?: Record<string, string>;
}