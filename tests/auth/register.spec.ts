import { expect, test } from "@playwright/test";

import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";

import { registerData } from "../../data/register.data";

// e2e test register
test.describe("Register", () => {
  for (const data of registerData) {
    const tag =
      data.expectedLogin === "success"
        ? ["@smoke", "@regression"]
        : "@regression";
    test(data.testCase, { tag }, async ({ page }) => {
      const loginPage = new LoginPage(page);

      // Login page
      await loginPage.gotoDomainLogin();

      // Chuyển sang Register
      await loginPage.signUp();

      // Register page
      const register = new RegisterPage(page);
      // random email
      const email =
        data.expectedLogin === "success"
          ? `thanhduy${Date.now()}@gmail.com`
          : data.email;
      await register.enterRegisterForm(
        data.name,
        email,
        data.password,
        data.interests,
        data.gender,
        data.state,
        data.hobbies,
      );
      if (data.expectedButton === "enabled") {
        await register.expectSignupButtonEnabled();
        await register.clickSignup();
        if (data.expectedLogin === "success") {
          await expect(page).toHaveURL(/\/login\/?$/);
          await loginPage.loginApplication(email, data.password);
          await loginPage.expectLoginSuccess();
        }
      } else {
        // điền chưa đủ form thì nút button signup bị disable
        await register.expectSignupButtonDisabled();
      }
    });
  }
});
