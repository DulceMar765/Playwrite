
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-10 - Importar, exportar y consultar proveedores', async ({ page }, testInfo) => {

  // Archivos asignados por navegador
  const archivos: Record<string, string> = {
    chromium: 'Proveedor_PT10_Chromium.xlsx',
    firefox: 'Proveedor_PT10_Firefox.xlsx',
    webkit: 'Proveedor_PT10_Webkit.xlsx'
  };

  const archivo = archivos[testInfo.project.name];

  if (!archivo) {
    throw new Error(`No hay un archivo asignado para ${testInfo.project.name}`);
  }

  // Nombres esperados por navegador
  const nombres: Record<string, string> = {
    chromium: 'Proveedor_Prueba_PT10_Chromium',
    firefox: 'Proveedor_Prueba_PT10_Firefox',
    webkit: 'Proveedor_Prueba_PT10_Webkit'
  };

  const nombreProveedor = nombres[testInfo.project.name];

  if (!nombreProveedor) {
    throw new Error(`No hay un proveedor asignado para ${testInfo.project.name}`);
  }

  // Iniciar sesión
  await login(page);

  // Entrar al módulo Compras
  await page.getByRole('option', {
    name: 'Compras',
    exact: true
  }).click();

  // Entrar al listado de proveedores
  await page.goto('/odoo/vendors');

  await expect(page.getByRole('button', {
    name: 'Nuevo'
  })).toBeVisible();

  // Consultar proveedor existente
  const proveedorExistente = page.getByRole('cell', {
    name: 'Ema Gomez Diaz',
    exact: true
  });

  await expect(proveedorExistente).toBeVisible();
  await proveedorExistente.click();

  // Consultar pestañas
  await page.getByRole('tab', {
    name: 'Ventas y compras'
  }).click();

  await page.getByRole('tab', {
    name: 'Facturación'
  }).click();

  await page.getByRole('tab', {
    name: 'Notas'
  }).click();

  // Regresar al listado
  await page.goto('/odoo/vendors');

  // Exportar proveedores
  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  const descargaPromise = page.waitForEvent('download');

  await page.getByRole('menuitem', {
    name: 'upload Exportar'
  }).click();

  const descarga = await descargaPromise;

  expect(descarga.suggestedFilename()).toBeTruthy();

  // Regresar al listado
  await page.goto('/odoo/vendors');

  // Abrir menú de acciones
  await page.getByRole('button', {
    name: 'Menú de acciones'
  }).click();

  // Entrar a importar
  await page.getByRole('menuitem', {
    name: 'download Importar'
  }).click();

  // Cargar archivo Excel
  await page.locator('input[name="ufile"]')
    .first()
    .setInputFiles(archivo);

  // Verificar reconocimiento de columnas
  await expect(page.getByRole('button', {
    name: 'Nombre close'
  })).toBeVisible();

  await expect(page.getByRole('button', {
    name: 'Correo electrónico close'
  })).toBeVisible();

  // Probar importación
  await page.getByRole('button', {
    name: 'Probar'
  }).click();

  // Verificar validación de Odoo
  await expect(page.getByText('Todo parece correcto.'))
    .toBeVisible();

  // Importar registros
  await page.getByRole('button', {
    name: 'Importar'
  }).click();

  // Esperar respuesta de Odoo
  await page.waitForLoadState('domcontentloaded');

  console.log('========== RESPUESTA DE ODOO ==========');
  console.log('URL:', page.url());
  console.log(await page.locator('body').innerText());
  console.log('=======================================');

  // No navegar todavía: primero observamos qué respondió Odoo.
  // La importación puede mostrar una notificación o una pantalla de resultado.

});
