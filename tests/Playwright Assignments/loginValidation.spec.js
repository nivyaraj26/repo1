const{test,expect}=require('@playwright/test')
test('Empty Login Attempt ',async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByRole('button').click()
    const errormsg=await page.locator('.errorMessage').textContent()
    console.log('Error Message : ',errormsg)
    await expect(errormsg).toContain('Email and Password is required')
})

test('Login with Email Only',async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator('#email1').fill('sibi@gmail.com')
    await page.getByRole('button').click()
    const pwderrormsg=await page.locator('.errorMessage').textContent()
    console.log('Password Error Message : ',pwderrormsg)
    await expect(pwderrormsg).toContain('Password is required')
})

test('Login with Password Only',async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator('#password1').fill('sibi@gmail.com')
    await page.getByRole('button').click()
    const emailerrormsg=await page.locator('.errorMessage').textContent()
    console.log('Email Error Message : ',emailerrormsg)
    await expect(emailerrormsg).toContain('Email is required')
})

 

test('Login with Invalid Credentials',async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator('#email1').fill('sibi@gmail.com')
    await page.locator('#password1').fill('sibi@gmail.com')
    await page.getByRole('button').click()
    const matcherrormsg=await page.locator('.errorMessage').textContent()
    console.log('Match Error Message : ',matcherrormsg)
    await expect(matcherrormsg).toContain("USER Email Doesn't Exist")
})