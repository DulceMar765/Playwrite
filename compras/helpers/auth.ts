
import { expect, type Page } from '@playwright/test';

export async function login(
  page: Page,
  user = process.env.ODOO_USER,
  pass = process.env.ODOO_PASS
) {
  if (!user || !pass) {
    throw new Error('Faltan las credenciales de Odoo en el archivo .env');
  }

  await page.goto('/web/login');

  await page.getByRole('textbox', {
    name: 'Correo electrónico'
  }).fill(user);

  await page.getByRole('textbox', {
    name: 'Contraseña'
  }).fill(pass);

  await page.getByRole('button', {
    name: 'Iniciar sesión'
  }).click();

  // Esperar a que Odoo complete la autenticación
  await expect(page).not.toHaveURL(/\/web\/login/, {
    timeout: 20000
  });
}
