class shippingDetails{
    constructor(page){
        this.page=page
        this.firstname=page.locator('#first-name')
        this.lastname=page.locator('#last-name')
        this.postalcode=page.locator('#postal-code')
        this.continuebtn=page.locator('#continue')

    }
    async shipment(firstname,lastname,postalcode){
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.postalcode.fill(postalcode)

    }

    async submission(){
        await this.continuebtn.click()
    }
}
module.exports=shippingDetails;