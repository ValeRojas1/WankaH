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

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pulseResultPanel() {
  const panel = document.querySelector(".result");
  if (!panel || prefersReducedMotion()) return;
  panel.classList.remove("is-updating");
  // Restart CSS animation
  void panel.offsetWidth;
  panel.classList.add("is-updating");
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
  pulseResultPanel();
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
  renderRecommendations(result.prepared);
}

function reviewReason(r) {
  const periodo = r.PeriodoModelo ? ` · ${r.PeriodoModelo}` : "";
  return `Distancia alta (${r.DistanciaCentro.toFixed(3)} > umbral ${M.umbral_distancia.toFixed(3)})${periodo}`;
}

function countBy(rows, keyFn) {
  const out = {};
  for (const r of rows) {
    const k = keyFn(r) || "(sin dato)";
    out[k] = (out[k] || 0) + 1;
  }
  return out;
}

function topEntries(obj, n = 3) {
  return Object.entries(obj)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);
}

function mean(nums) {
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
}

/** Asistente de revisión: reglas transparentes sobre DistanciaAlta + perfiles G1–G4. */
function buildRecommendations(assignments) {
  const review = assignments.filter((r) => r.DistanciaAlta);
  const total = assignments.length;
  const recs = [];

  if (!review.length) {
    return {
      reviewCount: 0,
      total,
      items: [
        {
          priority: "baja",
          title: "Sin líneas de distancia alta en este lote",
          summary:
            "Ninguna venta superó el umbral de distancia del modelo. No hay cola prioritaria de revisión por atipicidad.",
          actions: [
            "Mantener el muestreo habitual de control comercial (sin escalar a dirección).",
            "Si la gerencia quiere un control preventivo, revisar una muestra aleatoria de G1 (alto importe y mayor descuento).",
          ],
          evidence: `0 de ${total} líneas asignadas con DistanciaAlta (umbral ${M.umbral_distancia.toFixed(3)}).`,
        },
      ],
    };
  }

  const byGroup = countBy(review, (r) => r.Segmento);
  const byCat = countBy(review, (r) => r.Categoria || "(sin categoría)");
  const byPeriod = countBy(review, (r) => r.PeriodoModelo || "(sin periodo)");
  const topGroup = topEntries(byGroup, 1)[0];
  const topCat = topEntries(byCat, 1)[0];
  const share = review.length / total;

  recs.push({
    priority: share >= 0.08 || review.length >= 10 ? "alta" : "media",
    title: "Abrir cola de revisión comercial",
    summary: `${review.length} línea(s) (${fmtPct(share)} del lote) se alejan del centro de su grupo. Conviene priorizarlas antes de cerrar el periodo o autorizar nuevas campañas.`,
    actions: [
      "Asignar un responsable comercial para validar descuento, costo y ticket en cada línea marcada.",
      "Documentar en acta si se acepta, se ajusta política o se investiga el caso.",
      "No tratar DistanciaAlta como fraude: es una señal descriptiva de atipicidad frente al modelo.",
    ],
    evidence: `Umbral p95 2024 = ${M.umbral_distancia.toFixed(3)}. Concentración: grupo ${topGroup[0]} (${topGroup[1]}), categoría ${topCat[0]} (${topCat[1]}).`,
  });

  for (const g of ["G1", "G2", "G3", "G4"]) {
    const subset = review.filter((r) => r.Segmento === g);
    if (!subset.length) continue;
    const centro = M.centros_originales[g];
    const descMean = mean(subset.map((r) => r.DescuentoPct));
    const margenMean = mean(subset.map((r) => r.MargenPct));
    const ventaMean = mean(subset.map((r) => r.VentaNetaSinIGV));
    const descGap = descMean - centro.DescuentoPct;
    const margenGap = margenMean - centro.MargenPct;
    const ventaCentro = Math.expm1(centro.LogVenta);

    if (g === "G1" || (descGap > 0.015 && margenGap < -0.02)) {
      recs.push({
        priority: g === "G1" || subset.length >= 3 ? "alta" : "media",
        title: `${g}: contrastar descuento frente a utilidad`,
        summary: `En ${subset.length} línea(s) atípicas de ${g}, el descuento medio es ${fmtPct(descMean)} (centro ${fmtPct(centro.DescuentoPct)}) y el margen medio ${fmtPct(margenMean)} (centro ${fmtPct(centro.MargenPct)}).`,
        actions: [
          actions[Number(g[1]) - 1],
          "Verificar si el descuento tuvo autorización formal y si el costo de la línea es correcto.",
          "Comparar con ventas del mismo producto/categoría sin DistanciaAlta antes de cambiar la política.",
        ],
        evidence: `Venta media S/ ${ventaMean.toFixed(2)} vs centro ~ S/ ${ventaCentro.toFixed(2)}. Δ descuento ${(descGap * 100).toFixed(1)} pp · Δ margen ${(margenGap * 100).toFixed(1)} pp.`,
      });
    } else if (g === "G2" || (descGap < -0.01 && ventaMean > ventaCentro * 1.15)) {
      recs.push({
        priority: "media",
        title: `${g}: identificar prácticas que conservan utilidad`,
        summary: `Hay ${subset.length} línea(s) atípicas en ${g} (importe alto / menor descuento). Pueden mostrar condiciones comerciales a replicar o casos de ticket fuera de lo habitual.`,
        actions: [
          actions[Number(g[1]) - 1],
          "Separar outliers por volumen (ticket muy alto) de outliers por combinación precio–margen.",
        ],
        evidence: `Descuento medio ${fmtPct(descMean)}; margen medio ${fmtPct(margenMean)}; venta media S/ ${ventaMean.toFixed(2)}.`,
      });
    } else if (g === "G3") {
      recs.push({
        priority: subset.length >= 4 ? "media" : "baja",
        title: `${g}: revisar si la promoción justifica el descuento`,
        summary: `${subset.length} línea(s) de importe bajo con mayor descuento se alejan del perfil. Conviene validar unidades adicionales y stock.`,
        actions: [
          actions[2],
          "Confirmar que la promoción no erosiona el margen por debajo del piso interno de la categoría.",
        ],
        evidence: `Descuento medio ${fmtPct(descMean)} · margen medio ${fmtPct(margenMean)}.`,
      });
    } else {
      recs.push({
        priority: "baja",
        title: `${g}: evaluar rol de complemento / cross-sell`,
        summary: `${subset.length} línea(s) atípicas en ${g} (importe bajo / menor descuento). Revisar si el ticket o el margen se desvían por mix o por error de costo.`,
        actions: [
          actions[3],
          "Si el margen es sano, priorizar continuidad; si el costo parece inconsistente, corregir maestro de costos.",
        ],
        evidence: `Descuento medio ${fmtPct(descMean)} · margen medio ${fmtPct(margenMean)}.`,
      });
    }
  }

  const catsSorted = topEntries(byCat, 2);
  if (catsSorted.length && catsSorted[0][1] >= 2 && catsSorted[0][0] !== "(sin categoría)") {
    const [cat, n] = catsSorted[0];
    recs.push({
      priority: n >= Math.ceil(review.length * 0.4) ? "alta" : "media",
      title: `Foco por categoría: ${cat}`,
      summary: `${n} de ${review.length} líneas a revisar concentran en «${cat}». Un patrón por categoría suele indicar política de descuento, costo o campaña, no un caso aislado.`,
      actions: [
        `Revisar con el encargado de ${cat} las reglas de descuento vigentes y el maestro de costos.`,
        "Decidir si se ajusta la política de la categoría o solo se corrigen casos puntuales.",
      ],
      evidence: topEntries(byCat, 3)
        .map(([c, k]) => `${c}: ${k}`)
        .join(" · "),
    });
  }

  const periods = Object.keys(byPeriod).filter((p) => p !== "(sin periodo)");
  if (periods.length >= 2) {
    const parts = topEntries(byPeriod, 4)
      .map(([p, n]) => `${p}: ${n}`)
      .join(" · ");
    recs.push({
      priority: "media",
      title: "Comparar periodos antes de generalizar",
      summary:
        "Hay líneas atípicas en más de un periodo. Evitar extrapolar una campaña de un año al otro sin mirar el desglose.",
      actions: [
        "Separar hallazgos de Desarrollo 2024 y Contraste 2025 en el informe a dirección.",
        "Usar 2025 solo como contraste retrospectivo, no como prueba de que una política nueva «funcionará».",
      ],
      evidence: parts,
    });
  }

  const worst = [...review].sort((a, b) => b.DistanciaCentro - a.DistanciaCentro).slice(0, 5);
  recs.push({
    priority: "media",
    title: "Priorizar las 5 distancias más altas",
    summary: "Empezar por los puntos más alejados del centro acelera la revisión sin revisar todo el lote de una vez.",
    actions: [
      "Validar IdRegistro, descuento, costo y categoría de cada caso listado.",
      "Marcar cada uno como: aceptar / corregir dato / derivar a auditoría interna.",
    ],
    evidence: worst
      .map(
        (r) =>
          `${r.IdRegistro} (${r.Segmento}, dist ${r.DistanciaCentro.toFixed(3)}, margen ${fmtPct(r.MargenPct)})`
      )
      .join(" · "),
  });

  const order = { alta: 0, media: 1, baja: 2 };
  recs.sort((a, b) => order[a.priority] - order[b.priority]);

  return { reviewCount: review.length, total, items: recs, byGroup, byCat, byPeriod };
}

function renderRecommendations(assignments) {
  const empty = $("rec-empty");
  const content = $("rec-content");
  if (!empty || !content) return;

  if (!assignments || !assignments.length) {
    empty.hidden = false;
    content.hidden = true;
    empty.textContent =
      "Aún no hay un lote cargado. Sube un Excel compatible para generar recomendaciones a partir de las líneas con distancia alta.";
    return;
  }

  const built = buildRecommendations(assignments);
  empty.hidden = true;
  content.hidden = false;

  $("rec-meta").textContent =
    built.reviewCount === 0
      ? `Lote de ${built.total} líneas asignadas · sin DistanciaAlta · modelo ${M.version}`
      : `Lote de ${built.total} líneas · ${built.reviewCount} para revisar · ${built.items.length} propuesta(s) · modelo ${M.version}`;

  $("rec-list").innerHTML = built.items
    .map(
      (r) => `<article class="rec-card priority-${r.priority}">
      <div class="rec-meta">
        <span class="rec-badge ${r.priority}">Prioridad ${r.priority}</span>
        <span>Asistente de revisión · reglas + perfiles K-means</span>
      </div>
      <h3>${r.title}</h3>
      <p>${r.summary}</p>
      <ul>${r.actions.map((a) => `<li>${a}</li>`).join("")}</ul>
      <p class="rec-evidence"><strong>Evidencia:</strong> ${r.evidence}</p>
    </article>`
    )
    .join("");

  const groupBits = built.byGroup
    ? topEntries(built.byGroup, 4)
        .map(([g, n]) => `${g}: ${n}`)
        .join(" · ")
    : "ninguna";

  $("rec-decision").innerHTML = `
    <h3>Para la decisión de dirección</h3>
    <p>Estas recomendaciones son un apoyo analítico. La dirección decide si se mantiene la política, se ajustan descuentos/costos o se investiga un subconjunto.</p>
    <ul>
      <li>¿Se acepta el riesgo comercial de las ${built.reviewCount} líneas atípicas sin cambiar reglas?</li>
      <li>¿Hay que endurecer autorizaciones de descuento en los grupos con más DistanciaAlta (${groupBits})?</li>
      <li>¿Corresponde un piloto acotado (categoría o canal) antes de una regla general?</li>
      <li>Registrar la decisión y el responsable; el modelo no ejecuta cambios ni prueba causalidad.</li>
    </ul>`;

  staggerRecommendationCards();
}

function staggerRecommendationCards() {
  const cards = document.querySelectorAll("#rec-list .rec-card");
  const decision = $("rec-decision");
  if (prefersReducedMotion()) {
    cards.forEach((c) => c.classList.add("is-in"));
    if (decision) decision.classList.add("is-in");
    return;
  }
  cards.forEach((card, i) => {
    card.classList.remove("is-in");
    window.setTimeout(() => card.classList.add("is-in"), 70 + i * 90);
  });
  if (decision) {
    decision.classList.remove("is-in");
    window.setTimeout(() => decision.classList.add("is-in"), 120 + cards.length * 90);
  }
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
  renderRecommendations([]);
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
  const batch = $("batch");
  batch.classList.add("batch-loading");
  $("batch-status").textContent = "Leyendo " + file.name + "…";
  $("batch-status").classList.remove("status-ready");
  try {
    // Breve pausa visual para que el estado de carga se perciba en archivos pequeños
    await new Promise((r) => setTimeout(r, prefersReducedMotion() ? 0 : 280));
    const buf = await file.arrayBuffer();
    const workbook = XLSX.read(buf, { type: "array", cellDates: true });
    const { name, rows } = sheetToObjects(workbook);
    const result = prepareRows(rows);
    renderBatch(result, { sheet: name, file: file.name });
    $("batch-status").textContent = "Listo · modelo " + M.version;
    $("batch-status").classList.add("status-ready");
  } catch (err) {
    showBatchError(err.message || String(err));
    $("batch-status").textContent = "";
    $("batch-status").classList.remove("status-ready");
  } finally {
    batch.classList.remove("batch-loading");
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

function setupRevealOnScroll() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  nodes.forEach((n) => io.observe(n));
}

function setupBarAnimations() {
  const bars = document.querySelectorAll("#dashboards .bars");
  if (!bars.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    bars.forEach((b) => b.classList.add("is-animated"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-animated");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.25 }
  );
  bars.forEach((b) => io.observe(b));
}

function setupStickyHeader() {
  const header = document.querySelector("header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupNavHighlight() {
  const links = Array.from(document.querySelectorAll("nav a[href^='#']"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!links.length || !sections.length) return;

  const setActive = (id) => {
    links.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
    });
  };

  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", href);
      setActive(target.id);
    });
  });

  if (!("IntersectionObserver" in window)) {
    setActive(sections[0].id);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible && visible.target.id) setActive(visible.target.id);
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.35, 0.55] }
  );
  sections.forEach((s) => io.observe(s));
}

function setupFileInteractions() {
  const input = $("excel");
  if (!input) return;
  ["dragenter", "dragover"].forEach((ev) =>
    input.addEventListener(ev, (e) => {
      e.preventDefault();
      input.classList.add("is-dragover");
    })
  );
  ["dragleave", "drop", "change"].forEach((ev) =>
    input.addEventListener(ev, () => input.classList.remove("is-dragover"))
  );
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
  renderRecommendations([]);
  setupRevealOnScroll();
  setupBarAnimations();
  setupStickyHeader();
  setupNavHighlight();
  setupFileInteractions();
}

document.addEventListener("DOMContentLoaded", init);
