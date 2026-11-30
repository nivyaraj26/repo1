const {test, expect} = require('@playwright/test')

test.skip('Mouse Action Demo', async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/hovers")
    const user1 = page.locator("//img[@alt='User Avatar']").nth(0)
    const user2 = page.locator("//img[@alt='User Avatar']").nth(1)
    const user3 = page.locator("//img[@alt='User Avatar']").nth(2)

    await user1.hover()
    //await page.waitForTimeout(2000)

    await user2.hover()
    await page.waitForTimeout(2000)

    await user3.hover()
    await page.waitForTimeout(2000)


})

test.skip('Mouse Action Doubleclick', async({page}) => {
    await page.goto("https://qa-practice.netlify.app/double-click")
    const button =page.locator("#double-click-btn")
    await button.dblclick()
    await page.waitForTimeout(2000)


})

test.skip('Mouse Action RightClick', async({page}) => {
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
    const rightclick =page.locator("//span[@class='context-menu-one btn btn-neutral']")
    await rightclick.click({button:"right"})
    await page.waitForTimeout(2000)


})
test('Drag and Drop', async({page}) => {
    await page.goto("https://jqueryui.com/droppable/")
    const pageFrame =page.frameLocator('.demo-frame')
    const toDrag = pageFrame.locator("#draggable");
    const toDrop = pageFrame.locator("#droppable");
    await toDrag.dragTo(toDrop);
})



