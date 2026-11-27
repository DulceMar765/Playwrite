# Automatización de pruebas – Módulo de Compras Odoo

## Descripción
Proyecto de automatización de pruebas funcionales del módulo de Compras de Odoo utilizando Playwright y TypeScript.

## Tecnologías utilizadas
- Playwright
- TypeScript
- Node.js
- Odoo
- Git y GitHub

## Módulos y pruebas
El proyecto contiene pruebas automatizadas para:

- Inicio de sesión.
- Validación de credenciales.
- Creación de proveedores.
- Validación de RFC.
- Creación de productos.
- Confirmación de órdenes de compra.
- Recepción de mercancía.
- Reportes de compras.
- Solicitudes de cotización.
- Importación y exportación de datos.

## Navegadores
Las pruebas están configuradas para ejecutarse en:
- Chromium
- Firefox
- WebKit

## Ejecución de pruebas

Ejecutar todas las pruebas:

```bash
npx playwright test compras/
```

Generar reporte HTML:

```bash
npx playwright test compras/ --reporter=html
```

Abrir el reporte:

```bash
npx playwright show-report
```

## Estructura del proyecto

```text
compras/
├── helpers/
├── PT-01-login-valido.spec.ts
├── PT-02-login-invalido.spec.ts
├── PT-03-crear-proveedor.spec.ts
├── ...
└── PT-13-menu-productos.spec.ts
```

## Reportes
Playwright genera un reporte HTML con los resultados de ejecución, pruebas exitosas y fallidas.

## Configuración
Las credenciales se administran mediante variables de entorno en un archivo `.env`.

**Nota:** No subir el archivo `.env` ni compartir credenciales en el repositorio.
