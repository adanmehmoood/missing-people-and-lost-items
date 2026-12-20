import {test,expect} from '@playwright/test';
test('staff login opens team workspace with dashboard navigation and no user portal option',async({page})=>{
 await page.goto('/staff/login');await expect(page.getByRole('link',{name:'User portal',exact:false})).toHaveCount(0);
 await page.getByLabel('Email',{exact:true}).fill('preview@example.invalid');await page.getByLabel('Password',{exact:true}).fill('anything');await page.getByRole('button',{name:'Open local workspace'}).click();
 await expect(page).toHaveURL(/\/admin\/preview\/home$/);const nav=page.getByRole('navigation',{name:'Team tools'});
 for(const name of ['Dashboard','Collection network','Review desk','Verification & resolutions','New complaints','Case updates','Help center','Official contacts','How we solve cases','Team hiring','Research center'])await expect(nav.getByRole('link',{name,exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'User portal',exact:false})).toHaveCount(0);
 await nav.getByRole('link',{name:'Team hiring',exact:true}).click();await page.getByLabel('Interview date').fill('2027-01-01');await page.getByLabel('Interview time (Pakistan time)').fill('18:30');await page.getByRole('button',{name:'Plan interview time'}).click();await expect(page.getByRole('status')).toContainText('18:30 PKT');
});
