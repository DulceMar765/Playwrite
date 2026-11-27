
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-09 - Importar y exportar órdenes de compra', async ({ page }) => {

  // 1. Iniciar sesión
  await login(page);

  // 2. Entrar a Órdenes de compra
  await page.getByRole('option', {
    name: 'Compras',
    exact: true
  }).click();

  await page.getByRole('button', {
    name: 'Órdenes'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Órdenes de compra'
  }).click();

  // 3. Abrir la orden P00013
  await page.getByRole('cell', {
    name: 'P00013',
    exact: true
  }).click();

  await page.getByRole('link', {
    name: 'Órdenes de compra'
  }).click();

  // 4. Abrir la orden P00012
  await page.getByRole('cell', {
    name: 'P00012',
    exact: true
  }).click();

  await page.getByRole('link', {
    name: 'Órdenes de compra'
  }).click();

  // 5. Abrir la orden P00008
  await page.getByRole('cell', {
    name: 'P00008',
    exact: true
  }).click();

  await page.getByRole('link', {
    name: 'Órdenes de compra'
  }).click();

  // 6. Abrir menú de acciones e Importar
  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  await page.getByRole('menuitem', {
    name: 'download Importar'
  }).click();

  // 7. Regresar al listado
  await page.getByRole('link', {
    name: 'Órdenes de compra'
  }).click();

  // 8. Exportar órdenes
  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  const descarga = page.waitForEvent('download');

  await page.getByRole('menuitem', {
    name: 'upload Exportar'
  }).click();

  const archivo = await descarga;

  expect(archivo.suggestedFilename()).toBeTruthy();

});
