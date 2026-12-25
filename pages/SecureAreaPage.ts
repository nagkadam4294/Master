import { Selector } from 'testcafe';
import { UiActions } from '../utils/UiActions';

export class SecureAreaPage {
    private readonly heading = Selector('h2').withText('Secure Area');

    constructor(private readonly ui: UiActions) {}

    async expectVisible(): Promise<void> {
        await this.ui.expectVisible(this.heading, 'The secure area heading was not found.');
    }

    async expectNotVisible(): Promise<void> {
        await this.ui.expectNotVisible(
            this.heading,
            'The secure area should not be displayed after a failed login.'
        );
    }
}
