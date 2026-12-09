import { test, expect } from '../fixtures';
import { users } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('login exitoso con standard_user', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('usuario bloqueado muestra error', async ({ loginPage }) => {
    await loginPage.login(users.locked);
    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  test('password incorrecta muestra error', async ({ loginPage }) => {
    await loginPage.login(users.wrongPassword);
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
});