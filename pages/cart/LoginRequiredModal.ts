// check user chưa login
import { Page, Locator, expect } from "@playwright/test";
import { BASE_URL } from "../../utils/url";

class CheckLoginCart {
  readonly page: Page;

  // lấy thông tin modal
  readonly modalTitle: Locator;
  readonly modalBody: Locator;
  readonly buttonCancel: Locator;
  readonly buttonAcceptLogin: Locator;

  constructor(page: Page) {
    this.page = page;

    // modal
    this.modalTitle = page.getByText("Enroll for this course", { exact: true });

    this.modalBody = page.getByText("Please log in to enroll in this course", {
      exact: true,
    });

    this.buttonCancel = page.getByRole("dialog").getByRole("button", {
      name: "Cancel",
    });

    this.buttonAcceptLogin = page.getByRole("dialog").getByRole("button", {
      name: "Log in",
    });
  }

  // Verify modal yêu cầu login dùng toBeVisible
  async expectLoginModal() {
    await expect(this.modalTitle).toBeVisible();
    await expect(this.modalBody).toBeVisible();
    await expect(this.buttonCancel).toBeVisible();
    await expect(this.buttonAcceptLogin).toBeVisible();
  }

  //click login
  async clickLogin() {
    await this.buttonAcceptLogin.click();
  }
  // accept login
  async expectLoginPage() {
    await expect(this.page).toHaveURL(BASE_URL + "/login");
  }
  // click cancel
  async clickCancel() {
    await this.buttonCancel.click();
  }
}

export default CheckLoginCart;
