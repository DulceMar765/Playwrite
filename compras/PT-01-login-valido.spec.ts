
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-01 - Inicio de sesión válido', async ({ page }) => {
  await login(page);

  await expect(page).not.toHaveURL(/\/web\/login/);
});
