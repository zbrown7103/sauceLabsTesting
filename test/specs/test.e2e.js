import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'
import ProductsPage from '../pageobjects/products.page.js'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open()

        await LoginPage.login('standard_user', 'secret_sauce')
        await expect(SecurePage.appLogo).toBeExisting()
        await ProductsPage.item(4).click()
        await expect(ProductsPage.header).toBeExisting()
        await browser.pause(5000)
    })
})

