import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'

const users = [
    { username: 'standard_user', password: 'secret_sauce', isValid: true },
    { username: 'standard_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },

    { username: 'locked_out_user', password: 'secret_sauce', isValid: false, errorMessage: 'Epic sadface: Sorry, this user has been locked out.' },
    { username: 'locked_out_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },

    { username: 'problem_user', password: 'secret_sauce', isValid: true },
    { username: 'problem_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },

    { username: 'performance_glitch_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },

    { username: 'error_user', password: 'secret_sauce', isValid: true },
    { username: 'error_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },

    { username: 'visual_user', password: 'secret_sauce', isValid: true },
    { username: 'visual_user', password: 'wrong_password', isValid: false, errorMessage: 'Epic sadface: Username and password do not match any user in this service' },
]

users.forEach(user => {
    describe('My Login application', () => {
        it('should login with valid credentials', async () => {
            await LoginPage.open()
            await LoginPage.login(user.username, user.password)
            if (user.isValid) {
                await expect(SecurePage.appLogo).toBeExisting()
            } else {
                await expect(LoginPage.errorMessage).toHaveText(user.errorMessage)
            }
        })
    })
})

