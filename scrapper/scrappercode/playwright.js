// ok this is some what working
const { chromium } = require("playwright");
const{ createContext }= require('../logic/geolocation')

async function runplayright(location) {
    console.log(location)
 // here we take location
    const browser = await chromium.launch({
        headless: false,
          args: ['--disable-blink-features=AutomationControlled']
    });

    const context=await createContext(
        browser,
        location.latitude,
        location.longitude
    )
    const page = await context.newPage();
await page.waitForTimeout(5000);
await page.addInitScript(()=>{
    delete navigator.webdriver
})
    await page.goto(`https://blinkit.com`,{
        waitUntil: "networkidle"
    });
    const prices = await page.$$eval(
        'div.tw-text-200.tw-font-semibold[data-pf="reset"]',
        (items) => {
            return items.map(item => item.innerText.trim());
        }
    );

    const titles = await page.$$eval(
        'div.tw-text-300.tw-font-semibold.tw-line-clamp-2[data-pf="reset"]',
        (items) => {
            return items.map(item => item.innerText.trim());
        }
    );
page.on('response', async (response) => {
    if(response.url().includes('/api/data')){
        const data = await response.json();
        console.log("api data:", data);
    }
})
    console.log("Titles:", titles);
    console.log("Prices:", prices);

    await browser.close();
}

module.exports = { runplayright };

