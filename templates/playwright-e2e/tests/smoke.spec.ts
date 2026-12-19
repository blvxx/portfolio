import { expect, test } from "@playwright/test";

test("local document renders expected heading", async ({ page }) => {
  await page.setContent("<main><h1>{{project_title}}</h1></main>");
  await expect(page.getByRole("heading", { name: "{{project_title}}" })).toBeVisible();
});
