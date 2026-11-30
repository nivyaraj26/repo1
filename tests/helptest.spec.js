const{test,expect}=require("@playwright/test")
import { login } from "./utils/login"
import { openInventory } from "./utils/navigation"

test("login and navigation",async ({page})=>{
    await login(page,"standard_user", "secret_sauce")
    await openInventory(page)
})