
import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './compras',

  fullyParallel: false,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  // Evita asignar undefined a workers
  ...(process.env.CI ? { workers: 1 } : {}),

  reporter: 'html',

  use: {
    // Coloca aquí la dirección real de tu Odoo
    baseURL: 'https://univerdidad-autonoma-de-tamaulipas.odoo.com/odoo',

    trace: 'on-first-retry',
    headless: false,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
