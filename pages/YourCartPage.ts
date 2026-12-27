import { Selector } from 'testcafe';
import { UiActions } from '../utils/UiActions';

export class YourCartPage {
    private readonly heading = Selector('.title').withText('Your Cart');
    private readonly cartItems = Selector('.cart_item');

    constructor(private readonly ui: UiActions) {}

    async expectProducts(productNames: string[]): Promise<void> {
        await this.ui.expectVisible(this.heading, 'The Your Cart page was not displayed.');
        await this.ui.expectCount(
            this.cartItems,
            productNames.length,
            'The cart does not contain the expected number of products.'
        );

        for (const productName of productNames) {
            await this.ui.expectVisible(
                this.cartItems.withText(productName),
                `The cart does not contain "${productName}".`
            );
        }
    }
}
