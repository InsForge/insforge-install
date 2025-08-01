import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { InsforgeInstaller } from '../installer.js';
import { InstallOptions } from '../types.js';
import fs from 'fs';
import os from 'os';
import path from 'path';

vi.mock('fs');
vi.mock('os');

describe('InsforgeInstaller', () => {
  const mockHomedir = '/home/testuser';
  const mockConfigContent = JSON.stringify({
    mcpServers: {}
  }, null, 2);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(os.homedir).mockReturnValue(mockHomedir);
    vi.mocked(os.platform).mockReturnValue('darwin');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('install', () => {
    it('should install MCP server for Claude client', async () => {
      const options: InstallOptions = {
        client: 'claude',
        apiKey: 'test-api-key',
        baseUrl: 'http://localhost:7130'
      };

      const configPath = path.join(mockHomedir, 'Library/Application Support/Claude/claude_desktop_config.json');
      
      vi.mocked(fs.existsSync).mockImplementation((path) => {
        if (path === configPath) return true;
        if (path === path.dirname(configPath)) return true;
        return false;
      });
      
      vi.mocked(fs.readFileSync).mockReturnValue(mockConfigContent);
      vi.mocked(fs.writeFileSync).mockImplementation(() => {});

      const installer = new InsforgeInstaller(options);
      await installer.install();

      expect(fs.writeFileSync).toHaveBeenCalledWith(
        configPath,
        expect.stringContaining('"insforge"')
      );
    });

    it('should handle missing config file', async () => {
      const options: InstallOptions = {
        client: 'cursor',
        apiKey: 'test-api-key'
      };

      vi.mocked(fs.existsSync).mockReturnValue(false);
      vi.mocked(fs.mkdirSync).mockImplementation(() => '');
      vi.mocked(fs.writeFileSync).mockImplementation(() => {});

      const installer = new InsforgeInstaller(options);
      await installer.install();

      expect(fs.mkdirSync).toHaveBeenCalled();
      expect(fs.writeFileSync).toHaveBeenCalled();
    });

    it('should not overwrite existing server without force flag', async () => {
      const options: InstallOptions = {
        client: 'claude',
        serverName: 'insforge'
      };

      const existingConfig = {
        mcpServers: {
          insforge: {
            command: 'existing',
            args: []
          }
        }
      };

      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readFileSync).mockReturnValue(JSON.stringify(existingConfig));

      const installer = new InsforgeInstaller(options);
      
      // Should not throw, but should exit early
      await installer.install();
      
      expect(fs.writeFileSync).not.toHaveBeenCalled();
    });

    it('should overwrite existing server with force flag', async () => {
      const options: InstallOptions = {
        client: 'claude',
        serverName: 'insforge',
        force: true
      };

      const existingConfig = {
        mcpServers: {
          insforge: {
            command: 'existing',
            args: []
          }
        }
      };

      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readFileSync).mockReturnValue(JSON.stringify(existingConfig));
      vi.mocked(fs.writeFileSync).mockImplementation(() => {});

      const installer = new InsforgeInstaller(options);
      await installer.install();
      
      expect(fs.writeFileSync).toHaveBeenCalled();
    });
  });

  describe('uninstall', () => {
    it('should remove MCP server from config', async () => {
      const options: InstallOptions = {
        client: 'claude',
        serverName: 'insforge'
      };

      const existingConfig = {
        mcpServers: {
          insforge: {
            command: 'npx',
            args: ['-y', '@insforge/insforge-mcp']
          },
          other: {
            command: 'other',
            args: []
          }
        }
      };

      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readFileSync).mockReturnValue(JSON.stringify(existingConfig));
      vi.mocked(fs.writeFileSync).mockImplementation(() => {});

      const installer = new InsforgeInstaller(options);
      await installer.uninstall();

      const writtenConfig = vi.mocked(fs.writeFileSync).mock.calls[0][1] as string;
      const parsedConfig = JSON.parse(writtenConfig);
      
      expect(parsedConfig.mcpServers.insforge).toBeUndefined();
      expect(parsedConfig.mcpServers.other).toBeDefined();
    });

    it('should handle missing server gracefully', async () => {
      const options: InstallOptions = {
        client: 'claude',
        serverName: 'nonexistent'
      };

      const existingConfig = {
        mcpServers: {
          other: {
            command: 'other',
            args: []
          }
        }
      };

      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readFileSync).mockReturnValue(JSON.stringify(existingConfig));

      const installer = new InsforgeInstaller(options);
      
      // Should not throw
      await installer.uninstall();
      
      expect(fs.writeFileSync).not.toHaveBeenCalled();
    });
  });
});