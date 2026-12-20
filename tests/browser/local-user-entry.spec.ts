import {test,expect} from '@playwright/test';
test('local user entry accepts arbitrary credentials without creating an account',async({page})=>{
 let authCalls=0;await page.route('**/auth/v1/token*',r=>{authCalls++;return r.abort()});await page.route('**/auth/v1/signup*',r=>{authCalls++;return r.abort()});
 await page.goto('/login');await page.getByLabel('Email',{exact:true}).fill('local@example.invalid');await page.getByLabel('Password',{exact:true}).fill('anything');await page.getByRole('button',{name:'Open user portal'}).click();await expect(page).toHaveURL(/\/user\/preview$/);await expect(page.getByRole('heading',{name:'Your portal',exact:true})).toBeVisible();expect(authCalls).toBe(0);
});
