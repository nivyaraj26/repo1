const { expect } = require("@playwright/test")

class summary{
    constructor(page){
        this.page=page
        this.subtotal=page.locator('.summary_subtotal_label')
        this.finishbtn=page.locator('#finish')

    }
    async summaryDetails(){
        const itemtotal=await this.subtotal.textContent()
        console.log(itemtotal)
        await expect(itemtotal).toContain('Item total: $')

    }

    async clickfinish(){
        await this.finishbtn.click()
    }
}
module.exports=summary