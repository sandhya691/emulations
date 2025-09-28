import { test, devices, chromium } from '@playwright/test';
 
test('Emulations example on SwagLabs in Edge', async () => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
 
  const browser = await chromium.launch({
    executablePath: edgePath,
    headless: false,
  });
 
  // iPhone 13 Emulation
  const iPhoneContext = await browser.newContext({
    ...devices['iPhone 13'],
  });
  const iPhonePage = await iPhoneContext.newPage();
  await iPhonePage.goto('https://www.saucedemo.com/');
  await iPhonePage.fill('#user-name', 'standard_user');
  await iPhonePage.fill('#password', 'secret_sauce');
  await iPhonePage.click('#login-button');
  await iPhonePage.waitForSelector('.inventory_list');
  console.log('iPhone 13 emulation loaded');
  await iPhoneContext.close();
 
  // Geolocation Emulation (Chennai)
  const geoContext = await browser.newContext({
    geolocation: { latitude: 13.0827, longitude: 80.2707 },
    permissions: ['geolocation'],
  });
  const geoPage = await geoContext.newPage();
  await geoPage.goto('https://www.saucedemo.com/');
  await geoPage.fill('#user-name', 'standard_user');
  await geoPage.fill('#password', 'secret_sauce');
  await geoPage.click('#login-button');
  await geoPage.waitForSelector('.inventory_list');
  console.log('Geolocation Chennai emulation loaded');
  await geoContext.close();
 
  // Locale and Timezone Emulation (FR/Paris)
  const localeContext = await browser.newContext({
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
  });
  const localePage = await localeContext.newPage();
  await localePage.goto('https://www.saucedemo.com/');
  await localePage.fill('#user-name', 'standard_user');
  await localePage.fill('#password', 'secret_sauce');
  await localePage.click('#login-button');
  await localePage.waitForSelector('.inventory_list');
  console.log(' Locale FR Paris emulation loaded');
  await localeContext.close();
 
  //Permissions Emulation (Camera & Microphone)
  const permContext = await browser.newContext({
    permissions: ['camera', 'microphone'],
  });
  const permPage = await permContext.newPage();
  await permPage.goto('https://www.saucedemo.com/');
  await permPage.fill('#user-name', 'standard_user');
  await permPage.fill('#password', 'secret_sauce');
  await permPage.click('#login-button');
  await permPage.waitForSelector('.inventory_list');
  console.log('Permissions Camera/Mic emulation loaded');
  await permContext.close();
 
  // Dark Mode Emulation
  const darkContext = await browser.newContext({
    colorScheme: 'dark',
  });
  const darkPage = await darkContext.newPage();
  await darkPage.goto('https://www.saucedemo.com/');
  await darkPage.fill('#user-name', 'standard_user');
  await darkPage.fill('#password', 'secret_sauce');
  await darkPage.click('#login-button');
  await darkPage.waitForSelector('.inventory_list');
  console.log(' Dark Mode emulation loaded');
  await darkContext.close();
 
  // Touch Emulation
  const touchContext = await browser.newContext({
    hasTouch: true,
  });
  const touchPage = await touchContext.newPage();
  await touchPage.goto('https://www.saucedemo.com/');
  await touchPage.fill('#user-name', 'standard_user');
  await touchPage.fill('#password', 'secret_sauce');
  await touchPage.click('#login-button');
  await touchPage.waitForSelector('.inventory_list');
  console.log(' Touch Enabled emulation loaded');
  await touchContext.close();
 
  // Viewport Emulation (800x600)
  const viewportContext = await browser.newContext({
    viewport: { width: 800, height: 600 },
  });
  const viewportPage = await viewportContext.newPage();
  await viewportPage.goto('https://www.saucedemo.com/');
  await viewportPage.fill('#user-name', 'standard_user');
  await viewportPage.fill('#password', 'secret_sauce');
  await viewportPage.click('#login-button');
  await viewportPage.waitForSelector('.inventory_list');
  console.log('Viewport 800x600 emulation loaded');
  await viewportContext.close();
 
});
 