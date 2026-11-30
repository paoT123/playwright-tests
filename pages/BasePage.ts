import { Page, Locator } from '@playwright/test';

export class BasePage {
    constructor(protected readonly page: Page) { }

    /**
     * Navigates to a specific sub-path by appending it to the baseUrl configured in playwright.config.ts
     * @param path The sub-route (e.g., '/login' or '/dashboard')
     */
    async navigateTo(path: string): Promise<void> {
        await this.page.goto(path);
    }

    /**
     * Explicitly waits for the network to become completely idle.
     * Super helpful right after logging in or when rendering heavy components.
     */
    async waitForNetworkIdle(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Safely clicks an element only after ensuring it is visible and attached to the DOM.
     * This reduces test flakiness significantly.
     * @param locator The Playwright Locator to interact with
     */
    async safeClick(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    /**
     * Captures a full-page screenshot and saves it inside a dedicated folder for debugging.
     * @param testName Name of the running test to identify the file easily
     */
    async takeDebugScreenshot(testName: string): Promise<void> {
        const cleanName = testName.replace(/\s+/g, '_').toLowerCase();
        await this.page.screenshot({
            path: `./screenshots/debug_${cleanName}.png`,
            fullPage: true
        });
    }
}
