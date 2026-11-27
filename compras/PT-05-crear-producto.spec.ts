
import { test } from '@playwright/test';
import { login } from './helpers/auth';
import { crearProducto, uid } from './helpers/odoo';

test('PT-05 - Crear producto', async ({ page }) => {
  await login(page);

  const nombre = `Producto_Prueba_${uid()}`;

  await crearProducto(page, nombre);
});
