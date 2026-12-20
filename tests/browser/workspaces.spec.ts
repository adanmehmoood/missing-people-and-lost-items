import {test,expect} from '@playwright/test';
test('public reports and private account entrance stay separate',async({page})=>{
 await page.goto('/dashboard');await expect(page.getByRole('heading',{name:'User login',exact:true})).toBeVisible();await expect(page.getByText('Ahmed Raza',{exact:true})).toHaveCount(0);
 await page.goto('/signup');await expect(page.getByRole('heading',{name:'Create your user account.'})).toBeVisible();await expect(page.locator('input[name="name"]')).toHaveCount(0);
 await page.goto('/staff/login');await expect(page.getByRole('heading',{name:'Staff sign in'})).toBeVisible();await expect(page.getByText('New here? Create an account')).toHaveCount(0);
});
test('item suggestions and recovery guidance are available',async({page})=>{
 await page.goto('/reports/22222222-2222-4222-8222-222222222222');await expect(page.getByRole('heading',{name:'Possible item matches'})).toBeVisible();
 await page.goto('/how-it-works');await expect(page.getByRole('heading',{name:'Missing people',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Lost & found items',exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('complaint portal hides public navigation and never invents collection partners',async({page})=>{
 await page.goto('/user');await expect(page.getByRole('heading',{name:'User login',exact:true})).toBeVisible();await expect(page.getByRole('link',{name:'Research center',exact:true})).toHaveCount(0);await expect(page.getByRole('link',{name:'Staff access',exact:true})).toHaveCount(0);
 await page.goto('/collection-centers');await expect(page.getByRole('heading',{name:'No collection points are active yet.'})).toBeVisible();
});
test('help directory filters medical contacts by province and retains national lines',async({page})=>{
 await page.goto('/help?region=Azad%20Jammu%20and%20Kashmir&category=Hospital');await expect(page.getByRole('heading',{name:'Muzaffarabad hospital helpline',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Mayo Hospital',exact:true})).toHaveCount(0);
 await page.goto('/help?region=Gilgit-Baltistan&category=Rescue');await expect(page.getByRole('heading',{name:'Rescue 1122 Gilgit',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Edhi ambulance',exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('team entrance explains five owners without exposing private records',async({page,request})=>{
 await page.goto('/admin/team');await expect(page.getByRole('heading',{name:'Five owners. One team.'})).toBeVisible();await expect(page.getByText('Adan, Saman, Rafia, Zarkish and Mairaj are the intended founding owners.',{exact:false})).toBeVisible();await expect(page.getByRole('button',{name:'Invite selected staff member'})).toHaveCount(0);
 const r=await request.post('/api/staff/access',{data:{}});expect(r.status()).toBe(503);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('private correction pages require login and preview mutations stay blocked',async({page,request})=>{
 await page.goto('/dashboard/cases/11111111-1111-4111-8111-111111111111/edit');await expect(page).toHaveURL(/\/login$/);await expect(page.getByRole('heading',{name:'User sign in',exact:true})).toBeVisible();
 for(const action of ['withdraw','case_controls','request_message']){const response=await request.post('/api/workflow',{data:{action}});expect(response.status()).toBe(503);}
 const edit=await request.patch('/api/cases/11111111-1111-4111-8111-111111111111',{data:{}});expect(edit.status()).toBe(503);
});
