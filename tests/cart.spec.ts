import { test, expect } from '../fixtures';
import { products } from '../data/users';

test.describe('Carrito', () => {
  test('agregar un producto actualiza el contador y aparece en el carrito', async ({
    page, loggedInInventory, cartPage,
  }) => {
    await loggedInInventory.addToCart(products.backpack);
    await expect(loggedInInventory.cartBadge).toHaveText('1');

    await loggedInInventory.openCart();
    await expect(page).toHaveURL(/cart/);
    await expect(cartPage.items).toContainText(products.backpack);
  });

  test('quitar un producto vacía el contador', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.removeFromCart(products.backpack);
    await expect(loggedInInventory.cartBadge).toHaveCount(0);
  });
});