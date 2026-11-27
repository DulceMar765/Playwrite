
import { test, expect } from '@playwright/test';
import { login } from './helpers/auth';

test('PT-12 - Exportar, validar e importar órdenes de compra', async ({ page }) => {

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

  // 4. Abrir el menú de acciones
const botonAcciones = page.getByRole('button', {
  name: 'Menú de acciones'
});

await botonAcciones.click();

// 5. Esperar a que aparezca Importar
const opcionImportar = page.getByRole('menuitem', {
  name: /Importar/
});

await expect(opcionImportar).toBeVisible();

// Seleccionar Importar con el teclado
await opcionImportar.press('Enter');

  // 6. Comprobar que se abrió la pantalla de importación
  let archivo = page.locator('input[name="ufile"]').first();

  await expect(archivo).toBeAttached();

  // 7. Cargar archivo incorrecto
  await archivo.setInputFiles(
    'Ordenes_Compra_PT12_ERROR.xlsx'
  );

  // 8. Probar la importación incorrecta
  await page.getByRole('button', {
    name: 'Probar'
  }).click();

  // 9. Comprobar que Odoo detecte el error
  await expect(
    page.getByText(/La importación falló/i)
  ).toBeVisible({
    timeout: 15000
  });

  // 10. Volver a subir el archivo
  await page.getByRole('button', {
    name: 'Volver a subir'
  }).click();

  // 11. Localizar nuevamente el campo de archivo
  archivo = page.locator('input[name="ufile"]').first();

  await expect(archivo).toBeAttached({
    timeout: 15000
  });

  // 12. Cargar archivo correcto
  await archivo.setInputFiles(
    'Ordenes_Compra_PT12_VALIDAS.xlsx'
  );

  // 13. Probar la importación correcta
  await page.getByRole('button', {
    name: 'Probar'
  }).click();

  // 14. Comprobar que no aparezca el error de importación
  await expect(
    page.getByText(/La importación falló/i)
  ).toBeHidden({
    timeout: 15000
  });

  // 15. Importar las órdenes
  await page.getByRole('button', {
    name: 'Importar',
    exact: true
  }).click();

  // 16. Verificar que se haya importado la primera orden
  await expect(
    page.getByText('PO-PT12-001').first()
  ).toBeVisible({
    timeout: 20000
  });

});
