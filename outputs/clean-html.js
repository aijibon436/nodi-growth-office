const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '30-day-growth-strategy.html');
let html = fs.readFileSync(filePath, 'utf8');

// 1. Remove custom page-header and page-footer divs
html = html.replace(/<div class="page-header">[\s\S]*?<\/div>/g, '');
html = html.replace(/<div class="page-footer">[\s\S]*?<\/div>/g, '');

// 2. Remove the CSS classes for custom headers/footers
html = html.replace(/\.page-header\s*\{[^}]*\}/g, '');
html = html.replace(/\.page-footer\s*\{[^}]*\}/g, '');

// 3. Replace .page CSS
html = html.replace(
  /\.page\s*\{[^}]*\}/,
  '.page { page-break-after: always; padding: 0; margin: 0; }'
);

// 4. Replace .title-page CSS  
html = html.replace(
  /\.title-page\s*\{[^}]*\}/,
  '.title-page { text-align: center; padding: 40mm 0; }'
);

// 5. Remove font import
html = html.replace(/@import url\([^)]+\);/g, '');

// 6. Fix font family to use system fonts
html = html.replace(
  "font-family: 'Inter', -apple-system, sans-serif;",
  "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;"
);

// 7. Ensure no page-break conflicts (remove inline page-break)
html = html.replace(/page-break-after:\s*always;?\s*/g, '');

fs.writeFileSync(filePath, html);
console.log('HTML cleaned successfully');
