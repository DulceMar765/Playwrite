
import { test } from '@playwright/test';
import { login } from './helpers/auth';
import { validarRFCInvalido } from './helpers/odoo';

test('PT-04 - Validar RFC inválido', async ({ page }) => {
  await login(page);
  await validarRFCInvalido(page);
});
