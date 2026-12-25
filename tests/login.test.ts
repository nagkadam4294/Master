import { LoginPage } from '../pages/LoginPage';
import { SecureAreaPage } from '../pages/SecureAreaPage';
import { TestData } from '../utils/TestData';
import { UiActions } from '../utils/UiActions';

fixture`Login`
    .page(LoginPage.url)
    .beforeEach(async t => {
        await t.deleteCookies();
    });

test('logs in with valid credentials', async t => {
    const ui = new UiActions(t);
    const loginPage = new LoginPage(ui);
    const secureAreaPage = new SecureAreaPage(ui);

    await loginPage.login(TestData.login.username, TestData.login.password);
    await loginPage.expectSuccessfulLoginMessage();
    await secureAreaPage.expectVisible();
});

test('rejects an invalid password', async t => {
    const ui = new UiActions(t);
    const loginPage = new LoginPage(ui);
    const secureAreaPage = new SecureAreaPage(ui);

    await loginPage.login(TestData.login.username, TestData.login.invalidPassword);
    await loginPage.expectLoginPageVisible();
    await secureAreaPage.expectNotVisible();
    await loginPage.dismissInvalidPasswordMessageIfPresent();
});

test('rejects empty username and password', async t => {
    const ui = new UiActions(t);
    const loginPage = new LoginPage(ui);
    const secureAreaPage = new SecureAreaPage(ui);

    await loginPage.login('', '');
    await loginPage.expectLoginPageVisible();
    await secureAreaPage.expectNotVisible();
});
