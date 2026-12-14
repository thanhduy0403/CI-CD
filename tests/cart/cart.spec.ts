import { test, expect } from "../../fixtures/test.fixture";
import CartPage from "../../pages/cart/CartPage";

test.describe("Cart", () => {
  test("Add to Cart", async ({ page, homePage }) => {
    const cartPage = new CartPage(page);
    const productName = await homePage.addProductToCart(
      "Playwright with Java ",
    );
    await homePage.clickCart();
    await expect(cartPage.getProduct(productName)).toBeVisible();
  });
});
