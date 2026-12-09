import { test, expect } from '../fixtures';
import { checkoutInfo, products } from '../data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page, loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('compra completa exitosa', async ({ page, checkoutPage }) => {
    await checkoutPage.fillInfo(checkoutInfo);
    await checkoutPage.continueButton.click();
    await expect(page.getByText(products.backpack)).toBeVisible();
    await checkoutPage.finishButton.click();
    await expect(checkoutPage.confirmation).toBeVisible();
  });

  test('formulario vacío muestra error de First Name', async ({ checkoutPage }) => {
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('sin Last Name muestra error', async ({ checkoutPage }) => {
    await checkoutPage.firstName.fill(checkoutInfo.firstName);
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('sin código postal muestra error', async ({ checkoutPage }) => {
    await checkoutPage.firstName.fill(checkoutInfo.firstName);
    await checkoutPage.lastName.fill(checkoutInfo.lastName);
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});