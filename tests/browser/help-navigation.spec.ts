import {test,expect} from '@playwright/test';
test('help categories show distinct results and medical guidance opens',async({page})=>{
 await page.goto('/help');
 const services=page.getByRole('navigation',{name:'Help services'});
 await services.getByRole('link',{name:'Hospitals & medical help',exact:true}).click();
 await expect(page).toHaveURL(/category=Hospital#help-results$/);
 await expect(page.locator('#help-results')).toHaveText('Hospitals & medical help');
 await expect(page.locator('.source-card').first()).toContainText('Hospital');
 await expect(services.getByRole('link',{name:'Hospitals & medical help',exact:true})).toHaveAttribute('aria-current','page');
 await services.getByRole('link',{name:'Shelters & referrals',exact:true}).click();
 await expect(page).toHaveURL(/category=Shelter#help-results$/);
 await expect(page.locator('.source-card').first()).toContainText('Shelter');
 await services.getByRole('link',{name:'Medical help tips',exact:true}).click();
 await expect(page).toHaveURL(/#medical-guidance$/);
 await expect(page.locator('#medical-guidance')).toBeInViewport();
});
