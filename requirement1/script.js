import { chromium } from "playwright";
import * as dotenv from "dotenv";

// (async () => {
//   const browser = await chromium.launch({ headless: false, channel: "chrome" });
//   const page = await browser.newPage();

//   await page.goto("https://accounts.google.com/");
//   // 👉 Aquí haces login manualmente con usuario y contraseña

//   await page.context().storageState({ path: "googleAuth.json" });
//   await browser.close();
// })();

dotenv.config();

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();

  
  await page.goto("https://accounts.google.com/");
  await page.fill('input[type="email"]', process.env.GOOGLE_USER);
  await page.click('button:has-text("Siguiente")');
  await page.waitForTimeout(2000); 
  await page.fill('input[type="password"]', process.env.GOOGLE_PASS);
  await page.click('button:has-text("Siguiente")');

  // Esperar redirección (por ejemplo a la página de Google)
  await page.waitForNavigation();

  console.log("✅ Login exitoso");
  await page.context().storageState({ path: "googleAuth.json" });
  
  
  await page.goto("https://www-sciencedirect-com.crai.referencistas.com/")
  await page.click("#btn-google")
  await page.waitForTimeout(5000)
  await page.screenshot({
    path: 'screenshot.png',
    fullPage: true,
  })
  
  //await browser.close();
})();


