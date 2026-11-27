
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
  await page.getByRole('button', {
    name: 'Agregar un producto'
  }).click();

  await page.getByRole('combobox', {
    name: 'Selecciona un producto'
  }).click();

  await page.getByRole('option', {
    name: /Papel bond/
  }).click();

  
  // 8. Establecer cantidad y precio
  const filaProducto = page.getByRole('row').filter({
    has: page.getByRole('combobox', {
      name: 'Selecciona un producto'
    })
  });

  const camposNumericos = filaProducto.getByRole('textbox');

  // Primer campo: cantidad
  await camposNumericos.nth(0).fill('1');

  // Segundo campo: precio unitario
  await camposNumericos.nth(1).fill('2000');

  // Verificar los valores
  await expect(camposNumericos.nth(0)).toHaveValue('1');
  await expect(camposNumericos.nth(1)).toHaveValue(/200/);

  // Verificar el total
  await expect(
    page.getByText('$ 232,00', { exact: true })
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
