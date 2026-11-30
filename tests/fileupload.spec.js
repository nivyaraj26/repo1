const {test, expect} = require('@playwright/test')
test.skip('Single file upload demo', async({page}) => {
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    await page.locator("#filesToUpload").setInputFiles("tests\\FileUpload\\1.JPG")
    await page.waitForTimeout(5000)
    await expect(page.locator("//ul[@id='fileList']")).toHaveText('1.JPG')
})

test('multiple file upload demo', async({page}) => {

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    await page.locator("#filesToUpload").setInputFiles(['tests\\FileUpload\\1.jpg',
        'tests\\FileUpload\\2.jpg'])
    await page.waitForTimeout(5000)
    await expect(page.locator("//ul[@id='fileList']/li[1]")).toHaveText('1.jpg')
    await expect(page.locator("//ul[@id='fileList']/li[2]")).toHaveText('2.jpg')
    await page.locator("#filesToUpload").setInputFiles([])
    await expect(page.locator("ul[id='fileList'] li")).toHaveText("No Files Selected")
    })