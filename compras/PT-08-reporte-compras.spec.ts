
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-08 - Reporte de compras', async ({ page }) => {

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

  // 4. Abrir Reportes de compras
  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  await page.getByRole('button', {
    name: 'Reportes'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Compras'
  }).click();

  // 5. Abrir hoja de cálculo
  await page.getByRole('button', {
    name: 'Hoja de cálculo'
  }).click();

  await expect(
    page.getByRole('textbox', { name: 'Nombre del gráfico' })
  ).toBeVisible();

  await page.getByRole('button', {
    name: 'Cerrar'
  }).click();

  // 6. Configurar búsqueda y filtros
  await page.getByRole('listitem', {
    name: 'buscar'
  }).nth(1).click();

  await page.getByRole('dialog').click();

  await page.locator('div').filter({
    hasText: /^Fecha límite de la orden$/
  }).nth(2).click();

  await page.getByRole('button', {
    name: 'Estado'
  }).click();

  await page.getByRole('combobox').first().selectOption('"in"');

  await page.getByRole('dialog').click();

  await page.getByRole('combobox').nth(1).selectOption('"purchase"');

  await page.getByRole('button', {
    name: 'Búsqueda',
    exact: true
  }).click();

  // 7. Configurar medidas del análisis
  await page.getByRole('button', {
    name: 'Subtotal arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. a facturar'
  }).click();

  await page.getByRole('button', {
    name: 'Cant. a facturar'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. facturada'
  }).click();

  await page.getByRole('button', {
    name: 'Cant. facturada'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. recibida'
  }).click();

  await page.getByRole('button', {
    name: 'Cant. recibida arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Costo promedio'
  }).click();

  await page.getByRole('button', {
    name: 'Costo promedio arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Días para recibir'
  }).click();

  await page.getByRole('button', {
    name: 'Días para recibir'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Subtotal'
  }).click();

  await page.getByRole('button', {
    name: 'Subtotal arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Total',
    exact: true
  }).click();

  await page.getByRole('button', {
    name: 'Total arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Volumen'
  }).click();

  await page.getByRole('button', {
    name: 'Volumen arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Número',
    exact: true
  }).click();

  // 8. Abrir tabla dinámica
  await page.getByRole('button', {
    name: 'Hoja de cálculo'
  }).click();

  await page.getByRole('img', {
    name: 'Tablero en blanco'
  }).click();

  await page.getByRole('button', {
    name: 'Cerrar'
  }).click();

  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  await page.getByRole('button', {
    name: 'Hoja de cálculo arrow_drop_down'
  }).click();

  await page.locator('div').filter({
    hasText: 'Análisis de compra'
  }).nth(4).click();

  await page.getByRole('button', {
    name: 'Descendente'
  }).click();

  await page.getByRole('button', {
    name: 'Tabla dinámica View'
  }).click();

  // 9. Primera descarga
  const descarga1 = page.waitForEvent('download');

  await page.getByRole('button', {
    name: 'Descargar xlsx'
  }).click();

  const archivo1 = await descarga1;
  expect(archivo1.suggestedFilename()).toMatch(/\.xlsx$/i);

  // 10. Segunda configuración y descarga
  await page.getByRole('button', {
    name: 'Medidas arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. a facturar'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. ordenada'
  }).click();

  const descarga2 = page.waitForEvent('download');

  await page.getByRole('button', {
    name: 'Descargar xlsx'
  }).click();

  const archivo2 = await descarga2;
  expect(archivo2.suggestedFilename()).toMatch(/\.xlsx$/i);

  // 11. Tercera configuración y descarga
  await page.getByRole('button', {
    name: 'Medidas arrow_drop_down'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. facturada'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Cant. recibida'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Costo promedio'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Días para confirmar'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Días para recibir'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Número de líneas'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Peso bruto'
  }).click();

  await page.getByRole('menuitem', {
    name: 'Volumen'
  }).click();

  const descarga3 = page.waitForEvent('download');

  await page.getByRole('button', {
    name: 'Descargar xlsx'
  }).click();

  const archivo3 = await descarga3;
  expect(archivo3.suggestedFilename()).toMatch(/\.xlsx$/i);

});
