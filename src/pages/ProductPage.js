export class ProductPage {

    constructor(page) {
        this.page = page;

        // Search elements
        this.searchInput = page.getByPlaceholder('Search');
        this.searchButton = page.getByRole('button', {
            name: 'Search',
            exact: true
        });

        this.clearSearchButton = page.locator('[data-test="search-reset"]');

        // Category filters
        this.hammerCheckbox = page.getByLabel('Hammer', { exact: true });
        this.screwdriverCheckbox = page.getByLabel('Screwdriver', { exact: true });

        // Sorting dropdown
        this.sortDropdown = page.locator('[data-test="sort"]');

        // Product elements
        this.productCards = page.locator('a.card[data-test^="product-"]');
        this.productNames = page.locator('[data-test="product-name"]');
        this.productPrices = page.locator('[data-test="product-price"]');
        this.co2Ratings = page.locator('[data-test="co2-rating-badge"]');
    }

    // A3: Search product
    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    // A3: Category filters
    async selectHammerCategory() {
        await this.hammerCheckbox.check();
    }

    async selectScrewdriverCategory() {
        await this.screwdriverCheckbox.check();
    }

    // A3: Clear search
    async clearSearch() {
        await this.clearSearchButton.click();
    }

    // A4: Sort products
    async sortProducts(sortOption) {
        await this.sortDropdown.selectOption(sortOption);
    }

    // A4: Get all product names
    async getProductNames() {
        return await this.productCards.locator('[data-test="product-name"]').allTextContents();
    }

    // A4: Get all product prices
    async getProductPrices() {
        const prices = await this.productCards.locator('[data-test="product-price"]').allTextContents();

        return prices.map(price => Number(price.replace(/[^0-9.]/g, '')));
    }

    // A4: Get all selected CO2 ratings
    async getProductCO2Ratings() {
        const ratings = [];

        const count = await this.productCards.count();

        for (let i = 0; i < count; i++) {
            const rating = await this.productCards
                .nth(i)
                .locator('[data-test="co2-rating-badge"] .co2-letter.active')
                .innerText();

            ratings.push(rating.trim());
        }

        return ratings;
    }

}
