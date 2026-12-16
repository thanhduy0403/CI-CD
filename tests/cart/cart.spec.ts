import { test, expect } from "../../fixtures/test.fixture";
import CartPage from "../../pages/cart/CartPage";

test.describe("Cart", () => {
  test(
    "Add to Cart",
    { tag: ["@smoke", "@regression"] },
    async ({ page, homePage, loggedIn }) => {
      const cartPage = new CartPage(page);
      const productName = await homePage.addProductToCart(
        "Selenium For Web Automation",
      );
      await homePage.clickCart();
      await expect(cartPage.getProduct(productName)).toBeVisible();
    },
  );
});
