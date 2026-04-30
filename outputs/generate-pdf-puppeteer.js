const puppeteer = require('puppeteer');
const path = require('path');

const htmlPath = 'file://' + path.resolve(__dirname, '30-day-growth-strategy.html');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
  await page.goto(htmlPath, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);

  const pdfPath = path.resolve(__dirname, '30-day-growth-strategy.pdf');
  
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' },
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div style="font-size:6pt;color:#999;width:100%;padding:2mm 15mm 0 15mm;"><span style="float:left;">Nodi AI &mdash; Confidential</span><span style="float:right;">30-Day Growth Strategy</span></div>',
    footerTemplate: '<div style="font-size:6pt;color:#bbb;width:100%;padding:1mm 15mm 0 15mm;text-align:center;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
  });

  await browser.close();
  
  const fs = require('fs');
  const stats = fs.statSync(pdfPath);
  console.log('PDF generated: ' + (stats.size / 1024).toFixed(1) + ' KB');
  
  // Count pages
  const content = fs.readFileSync(pdfPath).toString();
  const pages = content.match(/\/Type\s*\/Page[^s]/g);
  console.log('Pages: ' + (pages ? pages.length : '?'));
})();
