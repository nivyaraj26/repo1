import { test, expect } from '@playwright/test';
import shippingDetails from './ShippingDetails.spec.js';
//import Login from './Login.spec.js';
//import { Login } from './Login.spec';
const Login=require('./Login.spec.js')
const dashboard=require('./dashboard.spec.js')
const cart=require('./cart.spec.js')
const ShippingDetails=require('./ShippingDetails.spec.js')
const summary=require('./Summary.spec.js')

test('Testing',async({page})=>{
     //Login
    const username = 'standard_user'
    const password='secret_sauce'

    const productName='Sauce Labs Backpack'

    const firstname="nivya"
    const lastname="raj"
    const postalcode='657688'

    const login = new Login(page);
    await login.gotoNavigation();
    await login.validLogin(username,password);

    const dash=new dashboard(page);
    await dash.printProducts()
    await dash.selectProduct(productName)

    const cartobj=new cart(page);
    await cartobj.getChecked()
    await cartobj.checkOut()

    const ship=new shippingDetails(page);
    await ship.shipment(firstname,lastname,postalcode)
    await ship.submission()

    const sum=new summary(page)
    await sum.summaryDetails()
    await sum.clickfinish()
})