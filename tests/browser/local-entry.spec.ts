import {test,expect} from '@playwright/test';
test('local entry accepts arbitrary values without authenticating or changing real access',async({page,request})=>{
 let providerWrites=0;page.on('request',r=>{if(r.url().includes('/auth/v1/')&&r.method()==='POST')providerWrites++});
 await page.goto('/staff/login');await page.getByLabel('Email',{exact:true}).fill('preview-person@example.invalid');await page.getByLabel('Password',{exact:true}).fill('anything');await page.getByRole('button',{name:'Open local workspace ↗'}).click();await expect(page).toHaveURL(/\/admin\/preview\/home$/);await page.getByRole('navigation',{name:'Team tools'}).getByRole('link',{name:'Review desk',exact:true}).click();await expect(page.getByText('LOCAL PREVIEW / EXAMPLE RECORDS',{exact:true})).toBeVisible();expect(providerWrites).toBe(0);
 await page.getByRole('button',{name:'Open example',exact:true}).first().click();await page.getByLabel('Responsible reviewer',{exact:true}).selectOption('Adan');await page.getByLabel('Preview case status',{exact:true}).selectOption('recovery_review');await expect(page.getByRole('status')).toContainText('Nothing was saved to Supabase.');
 await page.reload();await expect(page.getByRole('heading',{name:'Choose an example case'})).toBeVisible();
 const blocked=await request.post('/api/staff/access',{data:{member:'11111111-1111-4111-8111-111111111111',role:'admin',active:true}});expect([401,503]).toContain(blocked.status());
});
test('local collection navigation avoids the real-admin access screen and keeps changes isolated',async({page,request})=>{
 await page.goto('/admin/collections');await expect(page).toHaveURL(/\/admin\/preview\/collections$/);await expect(page.getByRole('heading',{name:'Admin access required'})).toHaveCount(0);
 await page.getByLabel('Center name',{exact:true}).fill('Example city desk');await page.getByLabel('City',{exact:true}).fill('Islamabad');await page.getByLabel('Opening hours',{exact:true}).fill('6–10 p.m.');await page.getByRole('button',{name:'Add local center'}).click();
 await page.getByLabel('Example found item',{exact:true}).selectOption('22222222-2222-4222-8222-222222222222');await page.getByLabel('Example center',{exact:true}).selectOption({label:'Example city desk · Islamabad'});await page.getByLabel('Receipt reference',{exact:true}).fill('LOCAL-123');await page.getByRole('button',{name:'Record local receipt'}).click();await expect(page.getByRole('status')).toContainText('no item has been collected');
 const real=await request.post('/api/collections',{data:{action:'match',match_id:'11111111-1111-4111-8111-111111111111',decision:'notify'}});expect([401,503]).toContain(real.status());expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
