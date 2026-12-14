import { BASE_URL } from "./../utils/url";
import { Page, Locator } from "@playwright/test";

class HomePage {
  readonly page: Page;
  readonly menu: Locator;
  readonly buttonSignOut: Locator;
  readonly iconCart: Locator;
  readonly tabManage: Locator;
  readonly selectManage: Locator;
  readonly courses: Locator;
  constructor(page: Page) {
    this.page = page;
    this.menu = page.getByAltText("menu");
    this.buttonSignOut = page.getByRole("button", { name: "Sign out" });
    this.iconCart = page.locator("button.cartBtn");
    this.tabManage = page.locator(".nav-menu-item-manage");
    this.selectManage = page.getByRole("link", { name: "Manage Courses" });
    // dùng để tìm kiếm courses
    this.courses = page.locator(".course-card");
  }
  async gotoDomain() {
    await this.page.goto(BASE_URL);
  }
  async logoutApplication() {
    await this.menu.click();
    await this.buttonSignOut.click();
  }

  async clickCart() {
    await this.iconCart.click();
  }

  async hoverManage() {
    await this.tabManage.hover();
  }

  async clickManageCourse() {
    await this.selectManage.click();
  }

  // add 1 sản phẩm theo tên
  async addProductToCart(productName: string) {
    const product = this.courses.filter({
      has: this.page.locator("h2.name", {
        hasText: productName,
      }),
    });
    await product.getByRole("button", { name: "Add to Cart" }).click();
    return productName;
  }
}

export default HomePage;
