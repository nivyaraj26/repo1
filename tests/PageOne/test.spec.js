import { test, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage'; 
import { CartPage } from './CartPage'; 
import { PlaceOrder} from './PlaceOrder';
test('test', async ({ page }) => {

    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('sibivarughese', 'test@123');

    //Home
//Home
const home = new HomePage(page);
await home.addProductToCart("Nexus 6");
await page.waitForTimeout(3000)
await home.gotoCart();
    
//Cart
const cart = new CartPage(page);
await page.waitForTimeout(3000);
const status = await cart.checkProductInCart('Nexus 6');


// Place Order / Checkout
    const order = new PlaceOrder(page);
    await order.clickOnPlaceOrder();
    await order.fillCustomerDetails('Sibi Varughese', 'India', 'Kerala', '1234567890123456', '12', '2026');
    await order.clickOnPurchase();
});

