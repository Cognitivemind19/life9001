// Test script using the Page Object Model

import { test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("test", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername("vikas.jadav@gmail.com"); //await loginPage.fillUsername("bipin.cognitivemind@gmail.com");
  await loginPage.fillPassword("Test@123");

  const homePage = await loginPage.clickLoginButton();
  await homePage.expectServiceTitleToBeVisible();
});
