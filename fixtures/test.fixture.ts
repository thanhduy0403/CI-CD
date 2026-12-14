import { test as base, expect } from "@playwright/test";
import LoginPage from "../pages/auth/LoginPage";
import HomePage from "../pages/HomePage";
import authData from "../data/auth.data";

type Fixitures = {
  loginPage: LoginPage;
  homePage: HomePage;
  loggedIn: void;
};

export const test = base.extend<Fixitures>({
  // fixture LoginPage
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  // fixture HomePage
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  // fixture loggedIn
  loggedIn: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoDomainLogin();
    await loginPage.loginApplication(
      authData.admin.email,
      authData.admin.password,
    );
    await use();
  },
});

export { expect };
