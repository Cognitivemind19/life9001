import { Page, expect } from "@playwright/test";
import HomePage from "./HomePage";

export default class LoginPage {
  private readonly My_Account = 'a[title="My Account"]';
  private readonly wait_for_dropdown = "ul.dropdown-menu.dropdown-menu-right";
  private readonly login_link = "Login";

  private readonly usernameInputSelector = "#input-email";
  //   //private readonly usernameInputSelectors = ["#username",'input[name="username"]', ".username", "//*[@id='username]"];
  private readonly passwordInputSelector = "#input-password";
  private readonly loginButtonSelector = "input[type='submit']";

  constructor(private page: Page) {}

  async quickLogin(username: string, password: string) {
    await this.navigateToLoginPage();
    await this.fillUsername(username);
    await this.fillPassword(password);
    return await this.clickLoginButton();
  }

  async navigateToLoginPage() {
    await this.page.goto("?");
    await this.page
      .locator(this.My_Account)
      .click()
      .catch((error) => {
        throw error; // rethrow the error if needed
      });
    await this.page
      .locator("ul.dropdown-menu.dropdown-menu-right")
      .waitFor({ state: "visible" });

    // Step 3: Click Login
    await this.page.getByRole("link", { name: "Login" }).click();
  }

  async fillUsername(username: string) {
    await this.page.locator(this.usernameInputSelector).fill(username);
  }

  //   async fillUsername_selfheal(username: string) {
  //     let usernameInputLocator = await findValidElement(this.page,this.usernameInputSelectors );
  //     await usernameInputLocator?.fill(username);
  //     const enteredValue = await usernameInputLocator?.inputValue();
  //     expect(enteredValue).toBe(username);

  //   }

  async fillPassword(password: string) {
    await this.page.locator(this.passwordInputSelector).fill(password);
  }

  async clickLoginButton() {
    await this.page
      .locator(this.loginButtonSelector)
      .click()
      .catch((error) => {
        throw error; // rethrow the error if needed
      });

    const homePage = new HomePage(this.page);
    return homePage;
  }
}
