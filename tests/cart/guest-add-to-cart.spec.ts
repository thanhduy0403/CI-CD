import { test, expect } from "@playwright/test";
import LoginRequiredModal from "../../pages/cart/LoginRequiredModal";
import LoginPage from "../../pages/auth/LoginPage";
import authData from "../../data/auth.data";
import HomePage from "../../pages/HomePage";

test.describe("Cart - Guest User", () => {
  test(
    "User phải đăng nhập khi thêm sản phẩm vào giỏ hàng",
    { tag: ["@smoke", "@regression"] },
    async ({ page }) => {
      const homePage = new HomePage(page);
      const loginRequiredModal = new LoginRequiredModal(page);
      const loginPage = new LoginPage(page);
      const productName = "Selenium For Web Automation";
      // vào home khi chưa login
      await homePage.gotoDomain();
      // click add to cart
      await homePage.addProductToCart(productName);
      // xác thực modal
      await loginRequiredModal.expectLoginModal();
      await loginRequiredModal.clickLogin();
      await loginRequiredModal.expectLoginPage();
      // tiến hành đăng nhập
      await loginPage.loginApplication(
        authData.admin.email,
        authData.admin.password,
      );
      // sau khi đăng nhập thực hiện thêm sản phẩm vào giỏ hàng
      await homePage.addProductToCart(productName);
      // kiểm tra sản phẩm đã có trong giỏ hàng chưa
      await homePage.clickCart();
    },
  );
});
