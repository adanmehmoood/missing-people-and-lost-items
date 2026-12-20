import {test,expect} from '@playwright/test';
test('user portal starts at login and contains no marketing or main-site navigation',async({page})=>{
 for(const path of ['/user','/user/help','/user/updates']){await page.goto(path);await expect(page).toHaveURL(/\/login$/);await expect(page.getByRole('heading',{name:'User login',exact:true})).toBeVisible();await expect(page.locator('a[href="/reports"]')).toHaveCount(0);await expect(page.getByRole('link',{name:'Main website ↗'})).toHaveCount(0);await expect(page.getByText(/Small actions|Human connections|Ready for the next step/)).toHaveCount(0);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
