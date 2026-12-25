import { Selector } from 'testcafe';
import { UiActions } from '../utils/UiActions';

export class LoginPage {
    static readonly url = 'https://the-internet.herokuapp.com/login';

    private readonly usernameInput = Selector('#username');
    private readonly passwordInput = Selector('#password');
    private readonly submitButton = Selector('button[type="submit"]');
    private readonly loginHeading = Selector('h2').withText('Login Page');
    private readonly errorFlash = Selector('#flash');
    private readonly errorFlashCloseButton = this.errorFlash.find('a.close');

    constructor(private readonly ui: UiActions) {}

    async login(username: string, password: string): Promise<void> {
        if (username !== '') {
            await this.ui.typeText(this.usernameInput, username);
        }
        if (password !== '') {
            await this.ui.typeText(this.passwordInput, password, true);
        }
        await this.ui.click(this.submitButton);
    }

    async expectLoginPageVisible(): Promise<void> {
        await this.ui.expectVisible(this.loginHeading, 'The login page should remain visible.');
    }

    async expectSuccessfulLoginMessage(): Promise<void> {
        await this.ui.expectTextContains(
            this.errorFlash,
            'You logged into a secure area!',
            'The successful-login message was not found.'
        );
    }

    async dismissInvalidPasswordMessageIfPresent(): Promise<void> {
        if (await this.ui.isVisible(this.errorFlash)) {
            await this.ui.expectTextContains(
                this.errorFlash,
                'Your password is invalid!',
                'The invalid-password message was not found.'
            );
            await this.ui.click(this.errorFlashCloseButton);
            await this.ui.expectNotVisible(this.errorFlash, 'The error message should be dismissed.');
        }
    }
}
