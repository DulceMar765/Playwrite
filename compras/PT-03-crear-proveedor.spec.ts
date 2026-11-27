import { test } from '@playwright/test';
import { login } from './helpers/auth';
import { crearProveedor, uid } from './helpers/odoo';

test('PT-03 - Crear proveedor', async ({ page }) => {
  await login(page);

  const nombre = `Proveedor_${uid()}`;

  await crearProveedor(page, nombre);
});