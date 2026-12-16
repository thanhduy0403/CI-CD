import { test } from "@playwright/test";
import LoginPage from "../../pages/auth/LoginPage";
import loginTestData from "../../data/login.data";

// update code login
test.describe("Login", () => {
  for (const data of loginTestData) {
    const tag =
      data.expected === "success" ? ["@smoke", "@regression"] : "@regression";
    test(data.testCase, { tag }, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.gotoDomainLogin();
      await loginPage.loginApplication(data.email, data.password);
      if (data.expected === "success") {
        await loginPage.expectLoginSuccess();
      } else {
        await loginPage.expectLoginFail();
      }
    });
  }
});
