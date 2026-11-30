import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {


    constructor(page: Page) {
        super(page);}

    get loginButton(): Locator{
        return this.page.locator('a[href*="/login"]')};
};