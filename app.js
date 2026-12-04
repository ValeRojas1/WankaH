/* Wanka Hogar · scoring K=4 (WANKA-K4-20261127) + carga Excel */
const M = {
  version: "WANKA-K4-20261127",
  k: 4,
  features: ["LogVenta", "DescuentoPct", "MargenPct"],
  scaler_mean: [5.876579962770781, 0.03769662921348315, 0.25426468191426144],
  scaler_scale: [1.2765484088753059, 0.026325065807351628, 0.08885981374439099],
  centros_estandarizados: [
    [0.9378091978318773, -0.6722349468369091, -0.859414383082475],
    [-0.7975962794396646, -0.7548145331288131, 0.8512459449513232],
    [1.1678809531458758, 1.1712328765617857, -1.3100567662557072],
    [-0.5098091959316372, 0.9771836319935018, 0.4632708427659033],
  ],
  mapa_segmentos: { 0: "G2", 1: "G4", 2: "G1", 3: "G3" },
  nombres_perfiles: {
    G1: "G1: importe mediano S/ 1419.53; descuento mediano 7%; margen mediano 14.1%",
    G2: "G2: importe mediano S/ 1440.60; descuento mediano 2%; margen mediano 16.5%",
    G3: "G3: importe mediano S/ 163.16; descuento mediano 7%; margen mediano 31.2%",
    G4: "G4: importe mediano S/ 133.08; descuento mediano 2%; margen mediano 34.2%",
  },
  umbral_distancia: 1.2643216563069752,
  centros_originales: {
    G1: { LogVenta: 7.3674365352649245, DescuentoPct: 0.06852941176470591, MargenPct: 0.1378532816702001 },
    G2: { LogVenta: 7.0737388020916905, DescuentoPct: 0.019999999999999993, MargenPct: 0.17789727990430204 },
    G3: { LogVenta: 5.22578384487425, DescuentoPct: 0.06342105263157896, MargenPct: 0.2954308427156466 },
    G4: { LogVenta: 4.858409701327213, DescuentoPct: 0.01782608695652175, MargenPct: 0.3299062380333041 },
  },
};

/* Resultados fijos del entregable (384 líneas) — no se recalculan en la demo */
const DASH = {
  version: "WANKA-K4-20261127",
  lineas: 384,
  desarrollo: 178,
  contraste: 206,
  silueta_2024: 0.4537,
  silueta_2025: 0.4640,
  silueta_ref2_2024: 0.4666,
  umbral: 1.2643,
  distancia_alta_total: 23,
  grupos: {
    G1: {
      label: "Importe alto · mayor descuento",
      perfil: "importe mediano S/ 1419.53; descuento 7%; margen 14.1%",
      n: 65,
      n2024: 34,
      n2025: 31,
      venta: 162606.0,
      util: 19369.53,
      margenPond: 0.1191,
      ventaMed: 1419.53,
      descMed: 0.07,
      margenMed: 0.141,
      centro: { venta: 1582.57, desc: 0.0685, margen: 0.1379 },
      cats: { Cocina: 17, Lavado: 19, Menaje: 0, Pequeños: 1, Refrig: 28 },
    },
    G2: {
      label: "Importe alto · menor descuento",
      perfil: "importe mediano S/ 1440.60; descuento 2%; margen 16.5%",
      n: 94,
      n2024: 37,
      n2025: 57,
      venta: 123572.62,
      util: 19326.09,
      margenPond: 0.1564,
      ventaMed: 1440.6,
      descMed: 0.02,
      margenMed: 0.165,
      centro: { venta: 1179.55, desc: 0.02, margen: 0.1779 },
      cats: { Cocina: 28, Lavado: 28, Menaje: 0, Pequeños: 2, Refrig: 36 },
    },
    G3: {
      label: "Importe bajo · mayor descuento",
      perfil: "importe mediano S/ 163.16; descuento 7%; margen 31.2%",
      n: 88,
      n2024: 38,
      n2025: 50,
      venta: 20585.11,
      util: 5979.63,
      margenPond: 0.2905,
      ventaMed: 163.16,
      descMed: 0.07,
      margenMed: 0.312,
      centro: { venta: 185.01, desc: 0.0634, margen: 0.2954 },
      cats: { Cocina: 0, Lavado: 0, Menaje: 36, Pequeños: 52, Refrig: 0 },
    },
    G4: {
      label: "Importe bajo · menor descuento",
      perfil: "importe mediano S/ 133.08; descuento 2%; margen 34.2%",
      n: 137,
      n2024: 69,
      n2025: 68,
      venta: 19667.64,
      util: 6272.58,
      margenPond: 0.3189,
      ventaMed: 133.08,
      descMed: 0.02,
      margenMed: 0.342,
      centro: { venta: 127.82, desc: 0.0178, margen: 0.3299 },
      cats: { Cocina: 0, Lavado: 0, Menaje: 63, Pequeños: 74, Refrig: 0 },
    },
  },
  kCompare: [
    { k: 2, sil2024: 0.4666, sil2025: 0.4295, min2024: 70, rol: "Referencia" },
    { k: 3, sil2024: 0.4204, sil2025: 0.4140, min2024: 38, rol: "Comparación" },
    { k: 4, sil2024: 0.4537, sil2025: 0.4640, min2024: 34, rol: "Principal exploratorio" },
    { k: 5, sil2024: 0.3849, sil2025: 0.4056, min2024: 26, rol: "Comparación" },
    { k: 6, sil2024: 0.3815, sil2025: 0.3512, min2024: 16, rol: "Comparación" },
  ],
};

const $ = (id) => document.getElementById(id);
const examples = [
  [1500, 1320, 7],
  [1500, 1245, 2],
  [180, 126, 7],
  [140, 91, 2],
];
const profiles = [
  "Importe alto y mayor descuento",
  "Importe alto y menor descuento",
  "Importe bajo y mayor descuento",
  "Importe bajo y menor descuento",
];
const actions = [
  "Contrasta el costo y la autorización del descuento con ventas del mismo producto.",
  "Compara estas condiciones con otras ventas del mismo producto para identificar prácticas que conservan utilidad.",
  "Revisa si las unidades adicionales de la promoción justifican el descuento concedido.",
  "Evalúa ofrecer el producto como complemento según su demanda, stock y utilidad en soles.",
];

const REQUIRED_MIN = ["IdRegistro", "Cantidad", "VentaNetaSinIGV", "CostoVenta", "DescuentoPct"];
const UNIT_COLS = ["Cantidad", "PrecioUnitSinIGV", "CostoUnitSinIGV", "DescuentoPct"];

let lastAssignments = [];

function periodoFromAnio(anio) {
  const a = num(anio);
  if (a === 2024) return "Desarrollo 2024";
  if (a === 2025) return "Contraste 2025";
  if (Number.isFinite(a)) return String(Math.trunc(a));
  const s = anio == null ? "" : String(anio).trim();
  return s;
}

function formatDescuentoHint(valor) {
  const n = Number(valor);
  if (!Number.isFinite(n)) return String(valor);
  const asPct = Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
  const frac = String(n / 100).replace(".", ",");
  return `para ${asPct} %, escribe ${frac}`;
}

function scoreLine(ventaNeta, costoVenta, descuentoFrac) {
  const raw = [Math.log1p(ventaNeta), descuentoFrac, (ventaNeta - costoVenta) / ventaNeta];
  const x = raw.map((n, i) => (n - M.scaler_mean[i]) / M.scaler_scale[i]);
  const ds = M.centros_estandarizados.map((a) => Math.hypot(...a.map((n, i) => n - x[i])));
  const dist = Math.min(...ds);
  const grupo = M.mapa_segmentos[ds.indexOf(dist)];
  return { grupo, dist, margenPct: raw[2], utilidad: ventaNeta - costoVenta, logVenta: raw[0] };
}

function score(v, c, dPct) {
  const r = scoreLine(v, c, dPct / 100);
  return [r.grupo, r.dist];
}

function renderSingle() {
  const [v, c, d] = ["venta", "costo", "desc"].map((k) => $(k).valueAsNumber);
  const [g, t] = score(v, c, d);
  const i = Number(g[1]) - 1;
  $("grupo").textContent = g;
  $("perfil").textContent = profiles[i];
  $("costo-total").textContent = "S/ " + c.toFixed(2);
  $("util").textContent = "S/ " + (v - c).toFixed(2);
  $("margen").textContent = (((v - c) / v) * 100).toFixed(2) + " %";
  $("dist").textContent = t.toFixed(3);
  $("alerta").textContent =
    t > M.umbral_distancia
      ? "Línea poco habitual para el modelo. Revisa sus condiciones."
      : "Distancia dentro del rango habitual de referencia.";
  $("accion").textContent = actions[i];
}

function example() {
  examples[$("ej").selectedIndex].forEach((n, i) => ($(["venta", "costo", "desc"][i]).value = n));
  renderSingle();
}

function normalizeHeader(h) {
  return String(h ?? "")
    .trim()
    .replace(/^\uFEFF/, "");
}

function pickSheet(workbook) {
  if (workbook.SheetNames.includes("Datos_400")) return "Datos_400";
  return workbook.SheetNames[0];
}

function sheetToObjects(workbook) {
  const name = pickSheet(workbook);
  const sheet = workbook.Sheets[name];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: null, raw: true });
  return { name, rows: rows.map((r) => {
    const out = {};
    for (const [k, v] of Object.entries(r)) out[normalizeHeader(k)] = v;
    return out;
  }) };
}

function num(v) {
  if (v == null || v === "") return NaN;
  if (typeof v === "number") return v;
  const s = String(v).trim().replace(",", ".");
  return Number(s);
}

function round2(x) {
  return Math.round((x + Number.EPSILON) * 100) / 100;
}

function prepareRows(rawRows) {
  const cols = rawRows.length ? Object.keys(rawRows[0]) : [];
  const hasMin = REQUIRED_MIN.every((c) => cols.includes(c));
  const hasUnits = UNIT_COLS.every((c) => cols.includes(c));
  if (!hasMin && !hasUnits) {
    throw new Error(
      "Faltan columnas. Se requieren IdRegistro, Cantidad, VentaNetaSinIGV, CostoVenta y DescuentoPct " +
        "(o Cantidad, PrecioUnitSinIGV, CostoUnitSinIGV y DescuentoPct para recalcular importes)."
    );
  }

  const prepared = [];
  const skipped = { vacias: 0, excluidas: 0, invalidas: 0, notas: 0 };
  const descuentoErrors = [];

  for (let i = 0; i < rawRows.length; i++) {
    const row = rawRows[i];
    const excelRow = i + 2; // fila 1 = encabezados
    const id = row.IdRegistro;
    if (id == null || String(id).trim() === "") {
      skipped.vacias++;
      continue;
    }
    if ("IncluirAnalisis" in row && num(row.IncluirAnalisis) !== 1) {
      skipped.excluidas++;
      continue;
    }

    let cantidad = num(row.Cantidad);
    let descuento = num(row.DescuentoPct);
    let ventaNeta = hasMin ? num(row.VentaNetaSinIGV) : NaN;
    let costoVenta = hasMin ? num(row.CostoVenta) : NaN;

    // Validar DescuentoPct (fracción 0–1) antes de recalcular o puntuar.
    if (!Number.isFinite(descuento)) {
      skipped.invalidas++;
      continue;
    }
    if (!(descuento >= 0 && descuento <= 1)) {
      if (descuento > 1 && descuento <= 100) {
        descuentoErrors.push(`Fila ${excelRow}: ${formatDescuentoHint(descuento)}`);
      } else {
        descuentoErrors.push(
          `Fila ${excelRow}: DescuentoPct debe estar entre 0 y 1 (fracción). Valor: ${descuento}`
        );
      }
      continue;
    }

    if (hasUnits) {
      const precio = num(row.PrecioUnitSinIGV);
      const costoU = num(row.CostoUnitSinIGV);
      if ([cantidad, precio, costoU, descuento].every(Number.isFinite)) {
        const ventaBruta = round2(cantidad * precio);
        const descMonto = round2(ventaBruta * descuento);
        ventaNeta = round2(ventaBruta - descMonto);
        costoVenta = round2(cantidad * costoU);
      }
    }

    if (![cantidad, ventaNeta, costoVenta].every(Number.isFinite)) {
      skipped.invalidas++;
      continue;
    }
    if (!(cantidad > 0 && ventaNeta > 0 && costoVenta > 0)) {
      skipped.notas++;
      continue;
    }

    const scored = scoreLine(ventaNeta, costoVenta, descuento);
    prepared.push({
      IdRegistro: String(id),
      Cantidad: cantidad,
      VentaNetaSinIGV: ventaNeta,
      CostoVenta: costoVenta,
      DescuentoPct: descuento,
      LogVenta: scored.logVenta,
      MargenBruto: scored.utilidad,
      MargenPct: scored.margenPct,
      Segmento: scored.grupo,
      Perfil: M.nombres_perfiles[scored.grupo],
      DistanciaCentro: scored.dist,
      DistanciaAlta: scored.dist > M.umbral_distancia ? 1 : 0,
      PeriodoModelo: periodoFromAnio(row.Anio),
      VersionModelo: M.version,
      KModelo: M.k,
      Categoria: row.Categoria ?? "",
      Anio: row.Anio ?? "",
      Canal: row.Canal ?? "",
    });
  }

  if (descuentoErrors.length) {
    const maxShow = 12;
    const shown = descuentoErrors.slice(0, maxShow);
    const more =
      descuentoErrors.length > maxShow
        ? `\n… y ${descuentoErrors.length - maxShow} fila(s) más con DescuentoPct inválido.`
        : "";
    throw new Error(
      "DescuentoPct debe ser una fracción entre 0 y 1 (ej. 0,07 = 7 %). Corrígelo antes de calcular:\n" +
        shown.join("\n") +
        more
    );
  }

  const ids = prepared.map((r) => r.IdRegistro);
  if (new Set(ids).size !== ids.length) {
    throw new Error("IdRegistro debe ser único en las líneas a asignar.");
  }
  if (!prepared.length) {
    throw new Error("No quedaron líneas positivas válidas para asignar grupos.");
  }
  return { prepared, skipped, totalRaw: rawRows.length };
}

function summarize(rows) {
  const groups = ["G1", "G2", "G3", "G4"];
  return groups.map((g) => {
    const subset = rows.filter((r) => r.Segmento === g);
    const venta = subset.reduce((a, r) => a + r.VentaNetaSinIGV, 0);
    const util = subset.reduce((a, r) => a + r.MargenBruto, 0);
    return {
      Segmento: g,
      Lineas: subset.length,
      VentaPositiva: venta,
      UtilidadBruta: util,
      MargenPonderado: venta ? util / venta : 0,
      DistanciaAlta: subset.filter((r) => r.DistanciaAlta).length,
      Perfil: M.nombres_perfiles[g],
    };
  });
}

function fmtMoney(n) {
  return "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtPct(n) {
  return (n * 100).toFixed(1) + " %";
}

function renderBatch(result, meta) {
  lastAssignments = result.prepared;
  const summary = summarize(result.prepared);
  const alta = result.prepared.filter((r) => r.DistanciaAlta).length;

  $("batch-meta").textContent =
    `Hoja «${meta.sheet}» · ${result.totalRaw} filas leídas · ${result.prepared.length} asignadas` +
    ` · excluidas ${result.skipped.excluidas}` +
    ` · notas/negativas ${result.skipped.notas}` +
    ` · inválidas ${result.skipped.invalidas}` +
    ` · DistanciaAlta ${alta}`;

  $("summary-body").innerHTML = summary
    .map(
      (s) => `<tr>
      <td><strong>${s.Segmento}</strong></td>
      <td>${s.Lineas}</td>
      <td>${fmtMoney(s.VentaPositiva)}</td>
      <td>${fmtMoney(s.UtilidadBruta)}</td>
      <td>${fmtPct(s.MargenPonderado)}</td>
      <td>${s.DistanciaAlta}</td>
    </tr>`
    )
    .join("");

  $("centros-body").innerHTML = ["G1", "G2", "G3", "G4"]
    .map((g) => {
      const c = M.centros_originales[g];
      return `<tr>
        <td><strong>${g}</strong></td>
        <td>${Math.expm1(c.LogVenta).toFixed(2)}</td>
        <td>${fmtPct(c.DescuentoPct)}</td>
        <td>${fmtPct(c.MargenPct)}</td>
      </tr>`;
    })
    .join("");

  const preview = result.prepared.slice(0, 50);
  $("assign-body").innerHTML = preview
    .map(
      (r) => `<tr>
      <td>${r.IdRegistro}</td>
      <td>${r.Segmento}</td>
      <td>${fmtMoney(r.VentaNetaSinIGV)}</td>
      <td>${fmtPct(r.DescuentoPct)}</td>
      <td>${fmtPct(r.MargenPct)}</td>
      <td>${r.DistanciaCentro.toFixed(3)}</td>
      <td>${r.DistanciaAlta ? "Sí" : "No"}</td>
    </tr>`
    )
    .join("");
  $("assign-note").textContent =
    result.prepared.length > 50
      ? `Mostrando 50 de ${result.prepared.length} asignaciones. Descarga el CSV para el detalle completo.`
      : `${result.prepared.length} asignaciones.`;

  const review = result.prepared.filter((r) => r.DistanciaAlta);
  $("btn-review").disabled = false;
  $("btn-review").textContent =
    review.length > 0
      ? `Ver líneas para revisar (${review.length})`
      : "Ver líneas para revisar (0)";
  $("review-panel").hidden = true;
  $("review-body").innerHTML = "";
  $("review-note").textContent = "";

  $("batch-results").hidden = false;
  $("batch-error").hidden = true;
  $("btn-download").disabled = false;
}

function reviewReason(r) {
  const periodo = r.PeriodoModelo ? ` · ${r.PeriodoModelo}` : "";
  return `Distancia alta (${r.DistanciaCentro.toFixed(3)} > umbral ${M.umbral_distancia.toFixed(3)})${periodo}`;
}

function showReviewLines() {
  if (!lastAssignments.length) return;
  const review = lastAssignments.filter((r) => r.DistanciaAlta);
  $("review-panel").hidden = false;
  if (!review.length) {
    $("review-note").textContent =
      `No hay líneas con DistanciaAlta en las ${lastAssignments.length} asignaciones (umbral ${M.umbral_distancia.toFixed(3)}).`;
    $("review-body").innerHTML = "";
    return;
  }
  const byPeriod = {};
  for (const r of review) {
    const key = r.PeriodoModelo || "(sin periodo)";
    byPeriod[key] = (byPeriod[key] || 0) + 1;
  }
  const periodSummary = Object.entries(byPeriod)
    .map(([k, n]) => `${k}: ${n}`)
    .join(" · ");
  $("review-note").textContent =
    `${review.length} línea(s) para revisar en todo el archivo (${lastAssignments.length} asignadas). ${periodSummary}.`;
  $("review-body").innerHTML = review
    .map(
      (r) => `<tr>
      <td>${r.IdRegistro}</td>
      <td>${r.Segmento}</td>
      <td>${fmtMoney(r.VentaNetaSinIGV)}</td>
      <td>${fmtPct(r.MargenPct)}</td>
      <td>${reviewReason(r)}</td>
    </tr>`
    )
    .join("");
  $("review-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showBatchError(msg) {
  $("batch-error").hidden = false;
  $("batch-error").textContent = msg;
  $("batch-results").hidden = true;
  $("btn-download").disabled = true;
  if ($("btn-review")) $("btn-review").disabled = true;
  if ($("review-panel")) $("review-panel").hidden = true;
  lastAssignments = [];
}

function downloadCsv() {
  if (!lastAssignments.length) return;
  const cols = [
    "IdRegistro",
    "Cantidad",
    "VentaNetaSinIGV",
    "CostoVenta",
    "DescuentoPct",
    "LogVenta",
    "MargenBruto",
    "MargenPct",
    "Segmento",
    "Perfil",
    "DistanciaCentro",
    "DistanciaAlta",
    "PeriodoModelo",
    "VersionModelo",
    "KModelo",
    "Categoria",
    "Anio",
    "Canal",
  ];
  const esc = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [cols.join(",")].concat(
    lastAssignments.map((r) => cols.map((c) => esc(r[c])).join(","))
  );
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `asignaciones_${M.version}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

async function handleExcel(file) {
  if (!file) return;
  if (typeof XLSX === "undefined") {
    showBatchError("No se cargó la librería de Excel (vendor/xlsx.full.min.js).");
    return;
  }
  $("batch-status").textContent = "Leyendo " + file.name + "…";
  try {
    const buf = await file.arrayBuffer();
    const workbook = XLSX.read(buf, { type: "array", cellDates: true });
    const { name, rows } = sheetToObjects(workbook);
    const result = prepareRows(rows);
    renderBatch(result, { sheet: name, file: file.name });
    $("batch-status").textContent = "Listo · modelo " + M.version;
  } catch (err) {
    showBatchError(err.message || String(err));
    $("batch-status").textContent = "";
  }
}

function renderDashboards() {
  if (!$("dash-kpis")) return;
  const groups = ["G1", "G2", "G3", "G4"];
  const maxN = Math.max(...groups.map((g) => DASH.grupos[g].n));
  const maxUtil = Math.max(...groups.map((g) => DASH.grupos[g].util));

  $("dash-kpis").innerHTML = [
    ["Líneas en el modelo", String(DASH.lineas), `${DASH.desarrollo} · 2024 · ${DASH.contraste} · 2025`],
    ["Silueta K=4 (2024)", DASH.silueta_2024.toFixed(4), `Ref. K=2: ${DASH.silueta_ref2_2024.toFixed(4)}`],
    ["Silueta K=4 (2025)", DASH.silueta_2025.toFixed(4), "Contraste retrospectivo"],
    ["Distancia alta", String(DASH.distancia_alta_total), `Umbral p95 2024: ${DASH.umbral.toFixed(3)}`],
  ]
    .map(
      ([label, value, sub]) => `<div class="kpi">
      <p class="label">${label}</p>
      <p class="value">${value}</p>
      <p class="sub">${sub}</p>
    </div>`
    )
    .join("");

  $("dash-dist").innerHTML = groups
    .map((g) => {
      const d = DASH.grupos[g];
      const w24 = (d.n2024 / maxN) * 100;
      const w25 = (d.n2025 / maxN) * 100;
      return `<div class="bar-row">
        <div class="name">${g}</div>
        <div class="bar-track">
          <div class="seg y2024" style="width:${w24}%" title="2024: ${d.n2024}"></div>
          <div class="seg y2025" style="width:${w25}%" title="2025: ${d.n2025}"></div>
        </div>
        <div class="val">${d.n}</div>
      </div>`;
    })
    .join("");

  $("dash-margen").innerHTML = groups
    .map((g) => {
      const d = DASH.grupos[g];
      const w = (d.util / maxUtil) * 100;
      return `<div class="bar-row bar-row-util">
        <div class="name">${g}</div>
        <div class="bar-track"><div class="bar-fill ${g.toLowerCase()}" style="width:${w}%"></div></div>
        <div class="val">${fmtMoney(d.util)}</div>
      </div>
      <p class="hint margen-pond-label">Margen ponderado: ${fmtPct(d.margenPond)}</p>`;
    })
    .join("");

  $("dash-perfiles").innerHTML = groups
    .map((g) => {
      const d = DASH.grupos[g];
      return `<div class="profile-card">
        <h3>${g}</h3>
        <p>${d.label}</p>
        <dl>
          <dt>Venta mediana (perfil)</dt><dd>${fmtMoney(d.ventaMed)}</dd>
          <dt>Descuento mediano</dt><dd>${fmtPct(d.descMed)}</dd>
          <dt>Margen mediano</dt><dd>${fmtPct(d.margenMed)}</dd>
          <dt>Centro · venta equiv.</dt><dd>${fmtMoney(d.centro.venta)}</dd>
          <dt>Centro · descuento</dt><dd>${fmtPct(d.centro.desc)}</dd>
          <dt>Centro · margen</dt><dd>${fmtPct(d.centro.margen)}</dd>
          <dt>Líneas</dt><dd>${d.n}</dd>
        </dl>
      </div>`;
    })
    .join("");

  $("dash-cats").innerHTML = groups
    .map((g) => {
      const c = DASH.grupos[g].cats;
      return `<tr>
        <td><strong>${g}</strong></td>
        <td>${c.Cocina}</td><td>${c.Lavado}</td><td>${c.Menaje}</td>
        <td>${c.Pequeños}</td><td>${c.Refrig}</td>
      </tr>`;
    })
    .join("");

  // Para exposición: se oculta el gráfico de barras de k; queda solo la tabla.
  if ($("dash-k")) $("dash-k").innerHTML = "";

  $("dash-k-table").innerHTML = DASH.kCompare
    .map(
      (r) => `<tr${r.k === 4 ? ' style="background:#e3f2ec"' : ""}>
      <td><strong>${r.k}</strong></td>
      <td>${r.sil2024.toFixed(4)}</td>
      <td>${r.sil2025.toFixed(4)}</td>
      <td>${r.min2024}</td>
      <td>${r.rol}</td>
    </tr>`
    )
    .join("");
}

function init() {
  $("form").onsubmit = (e) => {
    e.preventDefault();
    renderSingle();
  };
  $("form").oninput = () => {
    if ($("form").checkValidity()) renderSingle();
    else {
      for (const k of ["grupo", "perfil", "costo-total", "util", "margen", "dist", "alerta", "accion"]) $(k).textContent = "";
      $("alerta").textContent = "Completa los tres valores válidos para ver el resultado.";
    }
  };
  $("ej").onchange = example;
  example();

  $("excel").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    handleExcel(file);
  });
  $("btn-download").addEventListener("click", downloadCsv);
  $("btn-review").addEventListener("click", showReviewLines);
  $("btn-sample").addEventListener("click", () => {
    window.location.href = "samples/Wanka_Hogar_Base_Analitica_400.xlsx";
  });

  renderDashboards();
}

document.addEventListener("DOMContentLoaded", init);
