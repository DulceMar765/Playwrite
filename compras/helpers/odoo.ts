import { expect, type Page } from '@playwright/test';

export const uid = () => Date.now().toString().slice(-6);

// ==========================================
// PT-03 - Crear proveedor
// ==========================================

export async function crearProveedor(page: Page, nombre: string) {
  // 1. Entrar al módulo Compras
  await page.goto('/odoo/purchase', {
  waitUntil: 'domcontentloaded',
  timeout: 60000
});
  await expect(page).not.toHaveURL(/\/web\/login/);

  // 2. Abrir el menú Órdenes
  const botonOrdenes = page.getByRole('button', {
    name: 'Órdenes'
  });

  await expect(botonOrdenes).toBeVisible();
  await botonOrdenes.click();

  // 3. Entrar a Proveedores
  const opcionProveedores = page.getByRole('menuitem', {
    name: 'Proveedores'
  });

  await expect(opcionProveedores).toBeVisible();
  await opcionProveedores.click();

  // 4. Esperar el listado de proveedores
  await expect(page).toHaveURL(/\/odoo\/vendors/);

  const botonNuevo = page.getByRole('button', {
    name: 'Nuevo',
    exact: true
  });

  await expect(botonNuevo).toBeVisible({ timeout: 15000 });
  await expect(botonNuevo).toBeEnabled();

  // 5. Crear proveedor
  await botonNuevo.click();

  // 6. Llenar nombre
  const campoNombre = page.getByRole('combobox', {
    name: 'Nombre (empresa o persona)'
  });

  await expect(campoNombre).toBeVisible();
  await campoNombre.fill(nombre);

  // 7. Guardar
  const botonGuardar = page.getByRole('button', {
    name: 'Guardar de forma manual'
  });

  await expect(botonGuardar).toBeVisible();
  await botonGuardar.click();

  // 8. Verificar que el proveedor se haya registrado
  await expect(
    page.getByText(nombre, { exact: true })
  ).toBeVisible({ timeout: 15000 });
}
// ==========================================
// PT-04 - Validar RFC inválido
// ==========================================
export async function validarRFCInvalido(page: Page) {

  // 1. Entrar directamente al módulo Compras
  // La sesión ya debe estar iniciada mediante login()
  await page.goto('/odoo/purchase');
  await expect(page).not.toHaveURL(/\/web\/login/);

  // 2. Esperar a que cargue el módulo
  const botonOrdenes = page.getByRole('button', {
    name: 'Órdenes'
  });

  await expect(botonOrdenes).toBeVisible();

  // 3. Abrir el menú Órdenes
  await botonOrdenes.click();

  // 4. Entrar a Proveedores
  const opcionProveedores = page.getByRole('menuitem', {
    name: 'Proveedores'
  });

  await expect(opcionProveedores).toBeVisible();
  await opcionProveedores.click();

  await expect(page).toHaveURL(/\/odoo\/vendors/);

  // 5. Crear proveedor
  await page.getByRole('button', {
    name: 'Nuevo'
  }).click();

  const nombre = `Proveedor_RFC_${uid()}`;

  const campoNombre = page.getByRole('combobox', {
    name: 'Nombre (empresa o persona)'
  });

  await expect(campoNombre).toBeVisible();
  await campoNombre.fill(nombre);

  // 6. Seleccionar México
  const campoPais = page.getByRole('combobox', {
    name: 'País'
  });

  await expect(campoPais).toBeVisible();
  await campoPais.click();
  await campoPais.fill('México');

  const opcionMexico = page.getByRole('option', {
    name: 'México',
    exact: true
  });

  await expect(opcionMexico).toBeVisible();
  await opcionMexico.click();

  // 7. Introducir RFC inválido
  const campoRFC = page.locator('[name="vat"] input');

  await expect(campoRFC).toHaveCount(1);
  await expect(campoRFC).toBeVisible();

  await campoRFC.fill('RFC123');
  await expect(campoRFC).toHaveValue('RFC123');

  // 8. Guardar proveedor
  await page.getByRole('button', {
    name: 'Guardar de forma manual'
  }).click();

  // 9. Verificar mensaje de RFC inválido
  await expect(
    page.getByText(/el número RFC.*no es válido/i)
  ).toBeVisible({ timeout: 10000 });
}

export async function crearProducto(page: Page, nombre: string) {

  // 1. Entrar al módulo Compras
  await page.goto('/odoo/purchase');
  await expect(page).not.toHaveURL(/\/web\/login/);

  // 2. Abrir el menú superior Productos
  const botonProductos = page.getByRole('button', {
    name: 'Productos',
    exact: true
  });

  await expect(botonProductos).toBeVisible();
  await botonProductos.click();

  // 3. Seleccionar Productos del menú desplegable
  const opcionProductos = page.getByRole('menuitem', {
    name: 'Productos',
    exact: true
  });

  await expect(opcionProductos).toBeVisible();
  await opcionProductos.click();

  // 4. Comprobar listado de productos
  await expect(page).toHaveURL(/\/odoo\/purchase-products/);

  // 5. Pulsar Nuevo
  const botonNuevo = page.getByRole('button', {
    name: 'Nuevo'
  });

  await expect(botonNuevo).toBeVisible();
  await botonNuevo.click();

  // 6. Comprobar y llenar nombre
  const campoNombre = page.getByPlaceholder(
    'Por ejemplo, hamburguesa de queso'
  );

  await expect(campoNombre).toBeVisible();
  await campoNombre.fill(nombre);
  await expect(campoNombre).toHaveValue(nombre);

  // ==========================================
  // 7. PESTAÑA COMPRAS
  // ==========================================

  const pestanaCompras = page.getByRole('tab', {
    name: 'Compras',
    exact: true
  });

  await expect(pestanaCompras).toBeVisible();
  await pestanaCompras.click();

  // Verificar tabla de proveedores
  await expect(
    page.getByRole('button', {
      name: /Agregar una línea/i
    })
  ).toBeVisible();

  // Verificar política de control de facturas
  await expect(
    page.getByText('Sobre cantidades ordenadas', {
      exact: true
    })
  ).toBeVisible();

  await expect(
    page.getByText('Sobre cantidades recibidas', {
      exact: true
    })
  ).toBeVisible();

  // Verificar descripción de compra
  await expect(
    page.getByText(/Descripción de compra/i)
  ).toBeVisible();

  // ==========================================
  // 8. PESTAÑA INVENTARIO
  // ==========================================

  const pestanaInventario = page.getByRole('tab', {
    name: 'Inventario',
    exact: true
  });

  await expect(pestanaInventario).toBeVisible();
  await pestanaInventario.click();

  // Verificar sección Logística
  await expect(
    page.getByText('Logística', {
      exact: true
    })
  ).toBeVisible();

  // Verificar Peso y Volumen
  await expect(
    page.getByText('Peso', {
      exact: true
    })
  ).toBeVisible();

  await expect(
    page.getByText('Volumen', {
      exact: true
    })
  ).toBeVisible();

  // ==========================================
  // 9. GUARDAR PRODUCTO
  // ==========================================

  const botonGuardar = page.getByRole('button', {
    name: 'Guardar de forma manual'
  });

  await expect(botonGuardar).toBeVisible();
  await botonGuardar.click();

  // 10. Verificar producto registrado
  await expect(
    page.getByText(nombre, {
      exact: true
    })
  ).toBeVisible({ timeout: 10000 });
}
