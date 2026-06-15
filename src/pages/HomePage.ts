import { Page, expect } from "@playwright/test";

export default class HomePage {
  private readonly serviceTitleSelector = "#content";

  constructor(private page: Page) {}

  async expectServiceTitleToBeVisible() {
    await expect(
      this.page
        .locator(this.serviceTitleSelector)
        .getByRole("heading", { name: "My Account" }),
    ).toBeVisible();
  }
}
