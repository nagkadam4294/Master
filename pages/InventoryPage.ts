import { Selector } from 'testcafe';
import { UiActions } from '../utils/UiActions';

export class InventoryPage {
    private readonly inventoryList = Selector('.inventory_list');

    constructor(private readonly ui: UiActions) {}

    async expectLoaded(): Promise<void> {
        await this.ui.expectVisible(this.inventoryList, 'The product inventory was not displayed.');
    }

    async addProductToCart(productName: string): Promise<void> {
        const productId = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const addToCartButton = Selector(`[data-test="add-to-cart-${productId}"]`);
        await this.ui.click(addToCartButton);
    }

    async openCart(): Promise<void> {
        await this.ui.click(Selector('[data-test="shopping-cart-link"]'));
    }
}
