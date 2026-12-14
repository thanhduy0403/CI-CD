import { Page, Locator, expect } from "@playwright/test";
import { BASE_URL } from "../../utils/url";

class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly clickSignup: Locator;
  constructor(page: Page) {
    this.page = page;
    this.username = page.locator("#email1");
    this.password = page.locator("#password1");
    this.loginButton = page.getByRole("button", {
      name: "Sign in",
    });
    this.clickSignup = page.getByRole("link", { name: "New user? Signup" });
  }

  async gotoDomainLogin() {
    await this.page.goto(BASE_URL + "/login");
  }

  // Nhập username và password vào form login
  async loginApplication(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  // chưa có tài khoản chọn đăng ký
  async signUp() {
    await this.clickSignup.click();
  }
  // Login success
  async expectLoginSuccess() {
    await expect(this.page).toHaveURL(BASE_URL + "/");
  }
  // login fail
  async expectLoginFail() {
    await expect(this.page).toHaveURL(BASE_URL + "/login");
  }
}

export default LoginPage;
