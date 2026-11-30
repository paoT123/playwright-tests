import { Page, Locator } from '@playwright/test';
import { HomePage } from '@project/pages/HomePage';
import { ProductsPage } from '@project/pages/ProductsPage';

export class PageManager {
    constructor(readonly page: Page) { }

    get homePage(): HomePage {
        return new HomePage(this.page);
    }

    get productsPage(): ProductsPage {
        return new ProductsPage(this.page);
    }

}