
import { test, expect } from '@playwright/test';

test('PT-02 - Inicio de sesión inválido', async ({ page }) => {
  await page.goto('/web/login');

  await page.getByRole('textbox', {
    name: 'Correo electrónico'
  }).fill('usuario_incorrecto@test.com');

  await page.getByRole('textbox', {
    name: 'Contraseña'
  }).fill('password_incorrecto');

  await page.getByRole('button', {
    name: 'Iniciar sesión'
  }).click();

  await expect(page).toHaveURL(/\/web\/login/);
});
