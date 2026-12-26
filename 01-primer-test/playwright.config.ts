import { defineConfig } from '@playwright/test';

const PORT = 3100;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: false,
  workers: 1, // el banco simulado guarda estado en memoria
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: 'npx tsx app/server.ts',
    url: `http://localhost:${PORT}/health`,
    reuseExistingServer: false,
    env: { PORT: String(PORT), BUGS: process.env.BUGS ?? '' },
  },
});
