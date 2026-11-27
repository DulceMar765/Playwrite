
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-11 - Crear y enviar solicitud de cotización', async ({ page }) => {

  // 1. Iniciar sesión
  await login(page);

  // 2. Entrar al módulo Compras
  await page.getByRole('option', {
    name: 'Compras',
    exact: true
  }).click();

  // 3. Entrar a Órdenes de compra
  await page.getByRole('button', {
    name: 'Órdenes'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Órdenes de compra'
  }).click();

  // 4. Crear una nueva solicitud de cotización
  await page.getByRole('button', {
    name: 'Nuevo'
  }).click();

  // 5. Seleccionar proveedor
  await page.getByRole('combobox', {
    name: 'Proveedor?'
  }).click();

  await page.getByRole('option', {
    name: 'Proveedor_090021'
  }).click();

  // 6. Agregar producto
  await page.getByRole('button', {
    name: 'Agregar un producto'
  }).click();

  const selectorProducto = page.getByRole('combobox', {
  name: 'Selecciona un producto'
});

await selectorProducto.click();

await page.getByRole('option', {
  name: /Cuaderno profesional cuadro chico 100 hojas/
}).click();

  // 7. Enviar solicitud de cotización
  await page.getByRole('button', {
    name: 'Enviar solicitud de cotización'
  }).click();

 // 8. Esperar la ventana de redacción
const ventanaCorreo = page.getByRole('dialog');

await expect(ventanaCorreo).toBeVisible();

await expect(
  ventanaCorreo.getByRole('heading', {
    name: 'Redactar correo electrónico'
  })
).toBeVisible();

// 9. Verificar que Odoo haya preparado el correo
await expect(
  ventanaCorreo.getByRole('textbox', {
    name: 'Asunto'
  })
).toBeVisible();

// 10. Enviar el correo
await ventanaCorreo.getByRole('button', {
  name: 'Enviar',
  exact: true
}).click();

// 11. Verificar que se cierre la ventana
await expect(ventanaCorreo).toBeHidden({
  timeout: 15000
});

});
