const { expect } = require("allure-playwright");

class cart{
    constructor(page){
        this.page=page;
        this.cartIcon=page.locator('.shopping_cart_link')
        this.cart=page.locator('.cart_item .inventory_item_name')
        this.checkoutbutton=page.locator('#checkout')
    }

    async getChecked(){
        await this.cartIcon.click()
        await expect(this.cart).toBeVisible()
    }

    async checkOut(){
        await this.checkoutbutton.click()
    }
}

module.exports=cart;