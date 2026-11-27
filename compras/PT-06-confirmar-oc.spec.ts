
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-06 - Confirmar orden de compra', async ({ page }) => {
  await login(page);

  // 1. Entrar al módulo Compras
  await page.goto('/odoo/purchase');

  // 2. Entrar a Órdenes de compra
  await page.getByRole('button', {
    name: 'Órdenes'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Órdenes de compra'
  }).click();

  // 3. Crear nueva orden
  await page.getByRole('button', {
    name: 'Nuevo'
  }).click();

  // 4. Seleccionar proveedor
  await page.getByRole('combobox', {
    name: 'Proveedor?'
  }).click();

  await page.getByRole('option', {
    name: 'Ema Gomez Diaz'
  }).click();

  // 5. Referencia del proveedor
  await page.getByRole('textbox', {
    name: 'Referencia de proveedor?'
  }).fill('FAC-1045');

  // 6. Seleccionar términos de pago
  await page.getByRole('combobox', {
    name: 'Términos de pago'
  }).click();

  await page.getByRole('option', {
    name: '30 días'
  }).click();

  // 7. Agregar producto
  // 7. Agregar producto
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
  
 // 8. Establecer cantidad y verificar importes

const filaProducto = page.getByRole('row').filter({
  has: page.getByRole('combobox', {
    name: 'Selecciona un producto'
  })
});

// Localizar los campos de la fila
const campos = filaProducto.locator('input.o_input');

// Cantidad
await campos.nth(0).fill('1');

// Esperar a que Odoo actualice la línea
await expect(campos.nth(0)).toHaveValue(/1/);

// Verificar el importe de la línea
await expect(
  filaProducto.getByText('$ 38,00', { exact: true })
).toBeVisible();

// Verificar el total con IVA
await expect(
  page.getByText('$ 44,08', { exact: true })
).toBeVisible();
  // 9. Confirmar orden
  const botonConfirmar = page.getByRole('button', {
    name: 'Confirmar orden'
  });

  await expect(botonConfirmar).toBeVisible();
  await botonConfirmar.click();

  // 10. Verificar que cambió a Orden de compra
  await expect(
    page.getByRole('radio', {
      name: 'Orden de compra'
    })
  ).toBeChecked();
});
