/**
 * Genera public/docs/rpt-puerto-benalmadena.pdf desde la página imprimible de la RPT,
 * para que el PDF coincida siempre con el organigrama de la web.
 * Uso: npm run build && node scripts/rpt-pdf.mjs  (necesita Chrome/Chromium y la web
 * servida en http://localhost:4321/puerto-benalmadena-web/, p. ej. con `npx astro preview`).
 */
import { chromium } from 'playwright';
const URL_RPT = process.env.RPT_URL ?? 'http://localhost:4321/puerto-benalmadena-web/transparencia/rpt-imprimible/';
const navegador = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const pagina = await navegador.newPage();
await pagina.goto(URL_RPT, { waitUntil: 'networkidle' });
await pagina.pdf({ path: 'public/docs/rpt-puerto-benalmadena.pdf', format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#777">Página <span class="pageNumber"></span> de <span class="totalPages"></span></div>', margin: { top: '18mm', bottom: '16mm', left: '18mm', right: '18mm' } });
await navegador.close();
console.log('RPT generada en public/docs/rpt-puerto-benalmadena.pdf');
