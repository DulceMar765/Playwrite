
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-07 - Recibir mercancía', async ({ page }, testInfo) => {

  // 1. Asignar una orden diferente a cada navegador
  const ordenes: Record<string, string> = {
    chromium: 'P00011',
    firefox: 'P00012',
    webkit: 'P00013'
  };

  const numeroOrden = ordenes[testInfo.project.name];

if (!numeroOrden) {
  throw new Error(`No hay una orden asignada para ${testInfo.project.name}`);
}

  // 2. Iniciar sesión
  await login(page);

  // 3. Entrar al módulo Compras
  await page.getByRole('option', {
    name: 'Compras',
    exact: true
  }).click();

  // 4. Entrar a Órdenes de compra
  await page.getByRole('button', {
    name: 'Órdenes'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Órdenes de compra'
  }).click();

  // 5. Abrir la orden correspondiente al navegador
  await page.getByRole('cell', {
    name: numeroOrden,
    exact: true
  }).click();

  // 6. Verificar y recibir mercancía
  const botonRecibir = page.getByRole('button', {
    name: 'Recibir'
  });

  await expect(botonRecibir).toBeVisible();
  await botonRecibir.click();

});
