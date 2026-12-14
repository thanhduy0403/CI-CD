import { Page, expect, Locator } from "@playwright/test";

class RegisterPage {
  readonly page: Page;

  readonly title: Locator;
  readonly inputName: Locator;
  readonly inputEmail: Locator;
  readonly inputPassword: Locator;
  readonly choiceInterests: Locator;
  readonly choiceGender: Locator;
  readonly selectState: Locator;
  readonly choiceHobbies: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.getByRole("heading", {
      name: /Sign Up/,
    });

    this.inputName = page.getByPlaceholder("Name");
    this.inputEmail = page.getByPlaceholder("Email");
    this.inputPassword = page.getByPlaceholder("Password");

    this.choiceInterests = page.locator(
      '.interests-div input[type="checkbox"]',
    );

    this.choiceGender = page.locator('.genders-div input[type="radio"]');

    this.selectState = page.locator("#state");

    this.choiceHobbies = page.locator("#hobbies");

    this.signupButton = page.getByRole("button", {
      name: "Sign up",
    });
  }

  async enterRegisterForm(
    name: string,
    email: string,
    password: string,
    interests: string[],
    gender: string,
    state: string,
    hobbies: string,
  ) {
    // Name
    await this.inputName.fill(name);

    // Email
    await this.inputEmail.fill(email);

    // Password
    await this.inputPassword.fill(password);

    // Interests
    for (const interest of interests) {
      await this.page
        .getByLabel(interest, {
          exact: true,
        })
        .check();
    }

    // Gender
    if (gender) {
      await this.page
        .locator(`.genders-div input[type="radio"][value="${gender}"]`)
        .check();
    }

    // State
    if (state) {
      await this.selectState.selectOption({
        label: state,
      });
    }

    // Hobbies
    if (hobbies) {
      await this.choiceHobbies.selectOption({
        label: hobbies,
      });
    }
  }

  async expectSignupButtonEnabled() {
    await expect(this.signupButton).toBeEnabled();
  }

  async expectSignupButtonDisabled() {
    await expect(this.signupButton).toBeDisabled();
  }

  async clickSignup() {
    await this.signupButton.click();
  }
}

export default RegisterPage;
