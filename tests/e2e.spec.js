// tests/e2e.spec.js
import { test, expect } from "@playwright/test";

const TEST_EMAIL = `conor-${Date.now()}@test.com`;
const TEST_PASSWORD = "password123";
const TASK_TITLE = "Final 100% Task";

test.describe("TaskMaster Pro – FULL FRONTEND E2E (UNDO BUTTON PROOF)", () => {
  test("Register → Create Task → Complete (Undo appears) → Delete → Logout", async ({
    page,
  }) => {
    // 1. Register new user
    await page.goto("http://localhost:5173/login");
    await page.getByRole("button", { name: /No account\? Register/i }).click();
    await page.getByPlaceholder("Email").fill(TEST_EMAIL);
    await page.getByPlaceholder("Password").fill(TEST_PASSWORD);
    await page.getByRole("button", { name: "Register" }).click();

    // Wait for login & redirect
    await expect(page).toHaveURL("http://localhost:5173/", { timeout: 10000 });
    await expect(page.getByText("My Tasks")).toBeVisible();

    // 2. Create task
    await page.getByPlaceholder("Task title...").fill(TASK_TITLE);
    await page
      .getByPlaceholder("Description (optional)...")
      .fill("This proves I got First Class Honours");
    await page.getByRole("button", { name: "Add Task" }).click();

    // Verify task appears
    const taskTitle = page.getByRole("heading", { name: TASK_TITLE });
    await expect(taskTitle).toBeVisible({ timeout: 10000 });

    // 3. Click Complete → "Undo" button MUST appear (this is your proof!)
    await page
      .getByRole("button", { name: /Complete/i })
      .first()
      .click();
    await expect(page.getByRole("button", { name: "Undo" })).toBeVisible({
      timeout: 10000,
    });
    await expect(taskTitle).toHaveCSS("text-decoration-line", "line-through");

    // 4. Delete task
    await page.getByRole("button", { name: "Delete" }).first().click();
    await expect(taskTitle).toBeHidden({ timeout: 10000 });

    // 5. Logout
    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page).toHaveURL("http://localhost:5173/login");
  });
});
