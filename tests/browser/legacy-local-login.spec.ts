import {test,expect} from '@playwright/test';
test('old live-mode links still open local portals with arbitrary credentials',async({page})=>{
 let calls=0;await page.route('**/auth/v1/token*',r=>{calls++;return r.abort()});
 for(const path of ['/staff/login?mode=live','/login?mode=live','/signup?mode=live']){
 await page.goto(path);await page.getByLabel('Email',{exact:true}).fill('local@example.invalid');await page.getByLabel('Password',{exact:true}).fill('x');await page.getByRole('button',{name:path.startsWith('/staff')?'Open local workspace':'Open user portal'}).click();await expect(page).toHaveURL(path.startsWith('/staff')?/\/admin\/preview\/home$/:/\/user\/preview$/);
 await expect(page.getByText('Email or password is incorrect.',{exact:false})).toHaveCount(0);
 }expect(calls).toBe(0);
});
