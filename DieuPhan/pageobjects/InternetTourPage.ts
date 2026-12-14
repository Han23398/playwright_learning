import { Page, expect } from '@playwright/test';
import { asyncWrapProviders } from 'async_hooks';
import { once } from 'process';

export const INTERNET = 'https://the-internet.herokuapp.com';
export const UploadFilePath = 'C:\\Automation Training\\playwright_learning\\DieuPhan\\data\\testfile.txt';
//export const UploadFilePath = '..\\DieuPhan\\data\\testfile.txt';

const internet_selectors = {
  dynamic_controls_URL: '/dynamic_controls',
  nested_frames__URL: '/nested_frames',
  javascript_alerts__URL: '/javascript_alerts',
  windows_URL: '/windows',
  upload_URL: '/upload',
  download_URL: '/download',
};

export class InternetTourPage {
  constructor(public page: Page) { }

async Test_Dynamic_Controls() {
    
 await this.page.goto(`${INTERNET}`+`${internet_selectors.dynamic_controls_URL}`);

    // enable the input and type into it    
    const enableButton = this.page.getByRole('button', { name: 'Enable' });
    await enableButton.click();
    const inputField = this.page.getByRole('textbox');
    await inputField.fill('Hello, World!');
    await expect(inputField).toHaveValue('Hello, World!');

    // disable the input and verify it is disabled
    const disableButton = this.page.getByRole('button', { name: 'Disable' });
    await disableButton.click();
    await expect(inputField).toBeDisabled();

  }

 
async Nested_Frames() {
    
 await this.page.goto(`${INTERNET}`+`${internet_selectors.nested_frames__URL}`);

    // verify the text of all four frames (LEFT, MIDDLE, RIGHT,BOTTOM).   
await expect(this.page.frameLocator('[name="frame-top"]').frameLocator('[name="frame-left"]').getByText('LEFT', { exact: true })).toBeVisible;
await expect(this.page.frameLocator('[name="frame-top"]').frameLocator('[name="frame-middle"]').getByText('MIDDLE', { exact: true })).toBeVisible;
await expect(this.page.frameLocator('[name="frame-top"]').frameLocator('[name="frame-right"]').getByText('RIGHT', { exact: true })).toBeVisible;
await expect(this.page.frameLocator('[name="frame-bottom"]').getByText('BOTTOM', { exact: true })).toBeVisible;;

  }

async Javascript_Alerts() {
    
 await this.page.goto(`${INTERNET}`+`${internet_selectors.javascript_alerts__URL}`);

    // handle all three dialogs in one test. 
await this.page.getByRole('button', { name: 'Click for JS Alert' }).click();
await this.page.press('body', 'Enter');
await expect(this.page.getByText('You successfully clicked an alert', { exact: true })).toBeVisible;

await this.page.getByRole('button', { name: 'Click for JS Confirm' }).click();
await this.page.press('body', 'Enter');
await expect(this.page.getByText('You clicked: Ok', { exact: true })).toBeVisible;

await this.page.getByRole('button', { name: 'Click for JS Prompt' }).click();
await this.page.press('body', 'Enter');
await expect(this.page.getByText('You entered: null', { exact: true })).toBeVisible;   


  }

  async Test_Windows() {
    
 await this.page.goto(`${INTERNET}`+`${internet_selectors.windows_URL}`);

    // open the new tab, verify it, close it.   
     await this.page.getByRole('link', { name: 'Click Here' }).click();
     const newPage = await this.page.context().waitForEvent('page');
     await expect(newPage).toHaveURL(/\/windows\/new/);
     await expect(newPage.getByText('New Window', { exact: true })).toBeVisible();
     await newPage.close();
     await expect(this.page).toHaveURL(/\/windows/);
  
  }


  async Upload_Download_File() {
 await this.page.goto(`${INTERNET}`+`${internet_selectors.upload_URL}`);

    // Upload a file with a unique name (e.g. include a timestamp)
     await this.page.locator('#file-upload').click();
     await this.page.setInputFiles('#file-upload', UploadFilePath);
     await this.page.locator('#file-submit').click();
     await expect(this.page.getByText('File Uploaded!', { exact: true })).toBeVisible();
     await expect(this.page.getByText('testfile.txt', { exact: true })).toBeVisible();
     await this.page.goto(`${INTERNET}`+`${internet_selectors.download_URL}`);
    // Download a file and verify it exists in the download directory
     const [download] = await Promise.all([
       this.page.waitForEvent('download'),
       this.page.getByRole('link', { name: 'testfile.txt' }).click()
     ]);
     const downloadPath = await download.path();
     console.log(`Downloaded file path: ${downloadPath}`);

    
     }
}
