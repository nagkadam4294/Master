import { Selector } from 'testcafe';
import { UiActions } from '../utils/UiActions';

export class SauceDemoLoginPage {
    static readonly url = 'https://www.saucedemo.com/';

    private readonly usernameInput = Selector('#user-name');
    private readonly passwordInput = Selector('#password');
    private readonly loginButton = Selector('#login-button');

    constructor(private readonly ui: UiActions) {}

    async login(username: string, password: string): Promise<void> {
        await this.ui.typeText(this.usernameInput, username);
        await this.ui.typeText(this.passwordInput, password, true);
        await this.ui.click(this.loginButton);
    }
}
