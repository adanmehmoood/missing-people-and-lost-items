import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.goto('/signup?mode=live');test.skip(!(await page.getByRole('button',{name:'Create account'}).count())||await page.getByRole('button',{name:'Create account'}).isDisabled(),'Session flow checks require the normal configured runtime, not the read-only preview.');});
const user={id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',aud:'authenticated',role:'authenticated',email:'signup-test@example.invalid',email_confirmed_at:new Date().toISOString(),app_metadata:{provider:'email',providers:['email']},user_metadata:{},created_at:new Date().toISOString()};
test('email/password signup opens complaint portal only when provider returns a session',async({page})=>{
 // Intercept both provider signup and destination: no real account or email is created.
 const encode=(v:unknown)=>Buffer.from(JSON.stringify(v)).toString('base64url');
 const token=encode({alg:'HS256',typ:'JWT'})+'.'+encode({sub:user.id,exp:Math.floor(Date.now()/1000)+3600,role:'authenticated'})+'.test-signature';
 await page.route('**/auth/v1/signup*',route=>route.fulfill({json:{access_token:token,token_type:'bearer',expires_in:3600,refresh_token:'test-refresh-token',user}}));
 await page.route('**/user',route=>route.fulfill({contentType:'text/html',body:'<h1>Complaint portal destination</h1>'}));
 await page.goto('/signup?mode=live');await expect(page.locator('input')).toHaveCount(2);await page.getByLabel('Email',{exact:true}).fill(user.email);await page.locator('input[name=password]').fill('Test-password-12345');await page.getByRole('button',{name:'Create account'}).click();await expect(page).toHaveURL(/\/user$/);await expect(page.getByRole('heading',{name:'Complaint portal destination'})).toBeVisible();
});
test('signup without a session does not pretend user is signed in',async({page})=>{
 await page.route('**/auth/v1/signup*',route=>route.fulfill({json:{...user,email_confirmed_at:null}}));
 await page.goto('/signup?mode=live');await page.getByLabel('Email',{exact:true}).fill(user.email);await page.locator('input[name=password]').fill('Test-password-12345');await page.getByRole('button',{name:'Create account'}).click();await expect(page.getByRole('status')).toContainText('Sign-in is not active');await expect(page).toHaveURL(/\/signup\?mode=live$/);await expect(page.getByText('Check your email to confirm your account.',{exact:true})).toHaveCount(0);
});
test('staff login distinguishes rejected credentials from missing staff permission',async({page})=>{
 let tokenRequests=0;
 await page.route('**/auth/v1/token*',route=>{tokenRequests++;return route.fulfill({status:400,json:{error_code:'invalid_credentials',msg:'Invalid login credentials'}})});
 await page.goto('/staff/login?mode=live');await page.getByLabel('Email',{exact:true}).fill(user.email);await page.locator('input[name=password]').fill('short1');await page.getByRole('button',{name:'Sign in',exact:false}).click();await expect(page.getByRole('status')).toContainText('Email or password is incorrect');expect(tokenRequests).toBe(1);
});
test('accepted password does not grant an ordinary account staff access',async({page})=>{
 const encode=(v:unknown)=>Buffer.from(JSON.stringify(v)).toString('base64url');const token=encode({alg:'HS256',typ:'JWT'})+'.'+encode({sub:user.id,exp:Math.floor(Date.now()/1000)+3600,role:'authenticated'})+'.test-signature';
 await page.route('**/auth/v1/token*',route=>route.fulfill({json:{access_token:token,token_type:'bearer',expires_in:3600,refresh_token:'test-refresh-token',user}}));await page.route('**/rest/v1/rpc/my_role',route=>route.fulfill({json:'user'}));
 await page.goto('/staff/login?mode=live');await page.getByLabel('Email',{exact:true}).fill(user.email);await page.locator('input[name=password]').fill('Test-password-12345');await page.getByRole('button',{name:'Sign in',exact:false}).click();await expect(page.getByRole('status')).toContainText('password was accepted, but staff access is not activated');await expect(page).toHaveURL(/\/staff\/login\?mode=live$/);
});
