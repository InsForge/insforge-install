import { homedir, platform } from 'os';
import { join } from 'path';

export function getHomePath(): string {
  return homedir();
}

export function getConfigPath(subPath: string): string {
  const home = getHomePath();
  const os = platform();
  
  if (os === 'darwin') {
    // macOS
    return join(home, 'Library', 'Application Support', subPath);
  } else if (os === 'win32') {
    // Windows
    return join(process.env.APPDATA || join(home, 'AppData', 'Roaming'), subPath);
  } else {
    // Linux and others
    return join(home, '.config', subPath);
  }
}

export function getClaudeConfigPath(): string {
  return getConfigPath('Claude/claude_desktop_config.json');
}

export function getCursorConfigPath(): string {
  const os = platform();
  if (os === 'darwin') {
    return join(getHomePath(), '.cursor', 'config.json');
  } else if (os === 'win32') {
    return join(process.env.APPDATA || join(getHomePath(), 'AppData', 'Roaming'), 'Cursor', 'config.json');
  } else {
    return join(getHomePath(), '.config', 'cursor', 'config.json');
  }
}

export function getWindsurfConfigPath(): string {
  const os = platform();
  if (os === 'darwin') {
    return join(getHomePath(), 'Library', 'Application Support', 'Windsurf', 'mcp.json');
  } else if (os === 'win32') {
    return join(process.env.APPDATA || join(getHomePath(), 'AppData', 'Roaming'), 'Windsurf', 'mcp.json');
  } else {
    return join(getHomePath(), '.config', 'windsurf', 'mcp.json');
  }
}

export function getClineConfigPath(): string {
  // Cline stores config in VS Code settings
  const os = platform();
  if (os === 'darwin') {
    return join(getHomePath(), 'Library', 'Application Support', 'Code', 'User', 'settings.json');
  } else if (os === 'win32') {
    return join(process.env.APPDATA || join(getHomePath(), 'AppData', 'Roaming'), 'Code', 'User', 'settings.json');
  } else {
    return join(getHomePath(), '.config', 'Code', 'User', 'settings.json');
  }
}