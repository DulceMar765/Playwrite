import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-13 - Exportar, importar y consultar productos', async ({ page }) => {
  await login(page);

  // Entrar directamente a Productos
  await page.goto('https://univerdidad-autonoma-de-tamaulipas.odoo.com/odoo/purchase-products');

  // IMPORTAR
  await page.getByRole('button', { name: 'Menú de acciones' }).click();
  await page.getByRole('menuitem', { name: 'download Importar' }).click();

  await page.getByRole('button', { name: 'Subir' }).first().click();

  await page.locator('input[name="ufile"]').first()
    .setInputFiles('importacion_productos_odoo_tanda3.xlsx');

  await page.getByRole('button', { name: 'Probar' }).click();
  await page.getByRole('button', { name: 'Probar' }).click();
  await page.getByRole('button', { name: 'Probar' }).click();

  await page.getByRole('button', { name: 'Importar' }).click();

  // Volver a Productos
  await page.getByRole('button', { name: 'more_horiz' }).click();
  await page.getByRole('menuitem', { name: 'Productos' }).click();

  // EXPORTAR
  await page.getByRole('button', { name: 'Menú de acciones' }).click();

  const downloadPromise = page.waitForEvent('download');

  await page.getByRole('menuitem', { name: 'upload Exportar' }).click();

  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBeTruthy();
});