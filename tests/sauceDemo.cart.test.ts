import { InventoryPage } from '../pages/InventoryPage';
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage';
import { YourCartPage } from '../pages/YourCartPage';
import { TestData } from '../utils/TestData';
import { UiActions } from '../utils/UiActions';

fixture`SauceDemo cart`
    .page(SauceDemoLoginPage.url)
    .beforeEach(async t => {
        await t.deleteCookies();
    });

test('adds four selected products to the cart', async t => {
    const ui = new UiActions(t);
    const loginPage = new SauceDemoLoginPage(ui);
    const inventoryPage = new InventoryPage(ui);
    const yourCartPage = new YourCartPage(ui);

    await t.setNativeDialogHandler((type, text) => {
        console.log(`Handling browser ${type} dialog: ${text}`);
        return true;
    });

    await loginPage.login(TestData.sauceDemo.username, TestData.sauceDemo.password);
    await inventoryPage.expectLoaded();

    for (const productName of TestData.sauceDemo.products) {
        await inventoryPage.addProductToCart(productName);
    }

    await inventoryPage.openCart();
    await yourCartPage.expectProducts(TestData.sauceDemo.products);
});
