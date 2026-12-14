import { Page, Locator } from "@playwright/test";

class CartPage {
  readonly page: Page;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.totalPrice = page.getByRole("heading", { name: /Total Price/ });
  }
  // check cache speed
  getProduct(productName: string) {
    return this.page.getByText(productName, {
      exact: true,
    });
  }
}

export default CartPage;
