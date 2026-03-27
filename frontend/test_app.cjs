const puppeteer = require('puppeteer');

(async () => {
    try {
        console.log("Launching browser...");
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();

        // Capture console and page errors
        page.on('console', msg => console.log('PAGE LOG:', msg.text()));
        page.on('pageerror', error => console.error('PAGE ERROR:', error.message));
        page.on('requestfailed', request => {
            console.error('REQUEST FAILED:', request.url(), request.failure().errorText);
        });

        console.log("Navigating to localhost:5173...");
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 10000 });

        console.log("Page loaded successfully.");
        await browser.close();
    } catch (e) {
        console.error("SCRIPT ERROR:", e);
    }
})();
