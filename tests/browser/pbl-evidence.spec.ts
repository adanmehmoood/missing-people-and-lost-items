import {test,expect} from '@playwright/test';
test('PBL user screenshots show login, complaint choices and service navigation',async({page},info)=>{
 const shot=async(name:string)=>page.screenshot({path:`docs/pbl/screenshots/${info.project.name}-${name}.png`,fullPage:true});
 await page.goto('/login');await expect(page.getByRole('button',{name:'Open user portal'})).toBeVisible();await shot('01-user-login');
 await page.getByLabel('Email',{exact:true}).fill('pbl-preview@example.invalid');await page.getByLabel('Password',{exact:true}).fill('preview-only');await page.getByRole('button',{name:'Open user portal'}).click();await expect(page).toHaveURL(/\/user\/preview$/);
 await expect(page.getByRole('radio',{name:'Missing person',exact:false})).toBeVisible();await expect(page.getByRole('button',{name:'Submit for team review'})).toBeDisabled();await shot('02-user-complaint');
 await page.getByRole('radio',{name:'Lost item',exact:false}).check();await expect(page.getByLabel('Item title',{exact:true})).toBeVisible();await expect(page.getByLabel('Item category',{exact:true})).toBeVisible();await shot('03-lost-item-form');
 await page.goto('/help?category=Hospital');await expect(page.getByRole('heading',{name:'Hospitals & medical help',exact:true})).toBeVisible();await shot('04-hospital-help');
 await page.goto('/help?category=Shelter');await expect(page.getByRole('heading',{name:'Shelters & referrals',exact:true})).toBeVisible();await shot('05-shelter-help');
});
test('PBL team screenshots show separate admin workflow and local review controls',async({page},info)=>{
 const shot=async(name:string)=>page.screenshot({path:`docs/pbl/screenshots/${info.project.name}-${name}.png`,fullPage:true});
 await page.goto('/staff/login');await expect(page.getByRole('link',{name:'User portal',exact:false})).toHaveCount(0);await shot('06-staff-login');
 await page.getByLabel('Email',{exact:true}).fill('pbl-team@example.invalid');await page.getByLabel('Password',{exact:true}).fill('preview-only');await page.getByRole('button',{name:'Open local workspace'}).click();await expect(page).toHaveURL(/\/admin\/preview\/home$/);await shot('07-admin-home');
 await page.goto('/admin/preview');await page.getByRole('button',{name:'Open example',exact:true}).first().click();await expect(page.getByLabel('Responsible reviewer',{exact:true})).toBeVisible();await shot('08-review-desk');
 await page.goto('/admin/preview/collections');await expect(page.getByRole('heading',{name:'Receive. Verify. Return.'})).toBeVisible();await shot('09-collection-network');
 await page.goto('/admin/preview/team');await expect(page.getByLabel('Interview time (Pakistan time)')).toBeVisible();await shot('10-team-hiring');
 await page.goto('/admin/preview/how-we-solve');await expect(page.getByRole('heading',{name:'How we solve cases',exact:true})).toBeVisible();await shot('11-recovery-steps');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
