import { chromium } from "playwright";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const base = "http://127.0.0.1:8765";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function upload(page, fileRel) {
  const filePath = path.join(root, fileRel);
  assert(fs.existsSync(filePath), `missing ${filePath}`);
  await page.setInputFiles("#excel", filePath);
  await page.waitForFunction(() => {
    const s = document.getElementById("batch-status");
    return s && s.textContent.includes("Listo");
  }, null, { timeout: 15000 });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log("PAGE_ERR", msg.text());
  });
  await page.goto(base + "/index.html");
  await page.evaluate(() => {
    localStorage.clear();
  });
  await page.reload();

  // --- 1. Carga exposición ---
  await upload(page, "samples/Wanka_Hogar_Exposicion_20.xlsx");
  const meta = await page.textContent("#batch-meta");
  assert(meta.includes("20 asignadas"), `meta: ${meta}`);
  assert(meta.includes("ventas poco habituales (modelo) 2"), `kmeans counter: ${meta}`);

  await page.click("#btn-review");
  await page.waitForSelector("#review-panel:not([hidden])");
  const reviewNote = await page.textContent("#review-note");
  assert(reviewNote.includes("2 línea"), reviewNote);
  const ids = await page.$$eval("#review-body tr td:first-child", (els) => els.map((e) => e.textContent.trim()));
  assert(JSON.stringify(ids.sort()) === JSON.stringify(["EXP-009", "EXP-017"]), `ids ${ids}`);

  // --- 2. Revisar EXP-009 ---
  await page.click('button[data-review="EXP-009"]');
  await page.waitForSelector("#review-modal:not([hidden])");
  const venta = await page.textContent("#rv-venta");
  const costo = await page.textContent("#rv-costo");
  const util = await page.textContent("#rv-util");
  const prod = await page.textContent("#rv-producto");
  assert(prod.includes("Lavadora"), prod);
  assert(venta.includes("1,460.00") || venta.includes("1460.00"), venta);
  assert(costo.includes("1,416.20") || costo.includes("1416.20"), costo);
  assert(util.includes("43.80"), util);

  await page.fill("#rv-responsable", "Ana Encargada");
  await page.selectOption("#rv-resultado", "Descuento autorizado");
  await page.fill("#rv-observacion", "Campaña validada con gerencia");
  await page.click("#form-review button[type=submit]");
  await page.waitForSelector("#review-modal[hidden]", { state: "attached" });

  // Recargar página y reabrir mismo archivo
  await page.reload();
  await upload(page, "samples/Wanka_Hogar_Exposicion_20.xlsx");
  await page.click("#btn-review");
  const note2 = await page.textContent("#review-note");
  assert(note2.includes("1 de 2"), note2);
  const estado009 = await page.$eval(
    'button[data-review="EXP-009"]',
    (btn) => btn.closest("tr").querySelector(".estado-pill").textContent.trim()
  );
  assert(estado009 === "Revisada", estado009);

  // CSV contiene decisión
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#btn-download"),
  ]);
  const csvPath = path.join("/tmp", await download.suggestedFilename());
  await download.saveAs(csvPath);
  const csv = fs.readFileSync(csvPath, "utf8");
  assert(csv.includes("Ana Encargada"), "CSV sin responsable");
  assert(csv.includes("Descuento autorizado"), "CSV sin resultado");
  assert(csv.includes("VentaPocoHabitual"), "CSV sin columna motivo");

  // --- 3. Motivo comercial ---
  await page.click("#btn-review");
  // Aplicar mínimo 15% Refrigeración
  await page.waitForSelector("#catmin-panel:not([hidden])");
  const catInput = page.locator('#catmin-body input[data-cat="Refrigeración"]');
  await catInput.fill("15");
  await page.click("#btn-save-catmin");
  await page.click("#btn-review");
  const ids3 = await page.$$eval("#review-body tr td:first-child", (els) => els.map((e) => e.textContent.trim()));
  assert(ids3.includes("EXP-001"), `falta EXP-001 ${ids3}`);
  assert(ids3.includes("EXP-009") && ids3.includes("EXP-017"), ids3);
  // una sola fila por id
  assert(new Set(ids3).size === ids3.length, "duplicados en lista");
  const meta3 = await page.textContent("#batch-meta");
  assert(meta3.includes("ventas poco habituales (modelo) 2"), meta3);

  await page.click('button[data-review="EXP-001"]');
  const motivos = await page.textContent("#rv-motivos");
  assert(motivos.includes("Margen por debajo del mínimo"), motivos);
  assert(motivos.includes("12") && motivos.includes("15"), motivos);
  const grupo = await page.textContent("#rv-grupo");
  assert(grupo.trim() === "G1", grupo);
  await page.click("#btn-close-review");

  // EXP-017 ambos motivos, una sola fila
  await page.click('button[data-review="EXP-017"]');
  const m17 = await page.textContent("#rv-motivos");
  assert(m17.includes("Venta poco habitual") && m17.includes("Margen por debajo del mínimo"), m17);
  await page.click("#btn-close-review");

  // Contador recomendaciones
  const recMeta = await page.textContent("#rec-meta");
  assert(recMeta.includes("2 poco habituales"), recMeta);

  // Limpiar mínimos para no contaminar piloto
  await page.click("#btn-clear-catmin");

  // --- 4. Piloto insuficiente ---
  await page.evaluate(() => localStorage.removeItem("wanka_hogar_piloto_fechas_v1"));
  await upload(page, "samples/Wanka_Hogar_Piloto_Insuficiente.xlsx");
  await page.click('a[href="#piloto"]');
  await page.waitForSelector("#pilot-content:not([hidden])");
  const insuf = await page.textContent("#pilot-metrics");
  assert(insuf.includes("Datos insuficientes para evaluar el piloto"), insuf);

  // --- 4b. Piloto comparable ---
  await upload(page, "samples/Wanka_Hogar_Piloto_Comparable.xlsx");
  await page.fill("#pilot-ref-start", "2025-01-06");
  await page.fill("#pilot-int-start", "2025-02-03");
  await page.click("#btn-pilot-apply");
  const metrics = await page.textContent("#pilot-metrics");
  assert(!metrics.includes("Datos insuficientes"), metrics);
  assert(metrics.includes("Margen ponderado"), metrics);
  assert(metrics.includes("Utilidad bruta"), metrics);
  assert(metrics.includes("12.0 %") || metrics.includes("12,0 %") || metrics.includes("12.0%"), metrics);
  // Recargar mismo archivo no debe duplicar: re-upload and check same util text pattern
  const utilLine = (await page.textContent("#pilot-metrics")).match(/Utilidad bruta[\s\S]*?S\/[\s\S]*?S\//);
  await upload(page, "samples/Wanka_Hogar_Piloto_Comparable.xlsx");
  await page.fill("#pilot-ref-start", "2025-01-06");
  await page.fill("#pilot-int-start", "2025-02-03");
  await page.click("#btn-pilot-apply");
  const metrics2 = await page.textContent("#pilot-metrics");
  // Same reference count should appear (12 reg / 14 reg)
  assert(metrics2.includes("(12 reg.)") && metrics2.includes("(14 reg.)"), metrics2);

  console.log("OK UI tests");
  await browser.close();
}

main().catch((e) => {
  console.error("FAIL", e);
  process.exit(1);
});
