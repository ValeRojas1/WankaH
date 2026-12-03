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

function scoreLine(ventaNeta, costoVenta, descuentoFrac) {
  const raw = [Math.log1p(ventaNeta), descuentoFrac, (ventaNeta - costoVenta) / ventaNeta];
  const x = raw.map((n, i) => (n - M.scaler_mean[i]) / M.scaler_scale[i]);
  const ds = M.centros_estandarizados.map((a) => Math.hypot(...a.map((n, i) => n - x[i])));
  const dist = Math.min(...ds);
  const grupo = M.mapa_segmentos[ds.indexOf(dist)];
  return { grupo, dist, margenPct: raw[2], utilidad: ventaNeta - costoVenta };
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

  for (const row of rawRows) {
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

    if (![cantidad, ventaNeta, costoVenta, descuento].every(Number.isFinite)) {
      skipped.invalidas++;
      continue;
    }
    if (descuento > 1 && descuento <= 100) descuento = descuento / 100;
    if (!(descuento >= 0 && descuento <= 1)) {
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
      MargenBruto: scored.utilidad,
      MargenPct: scored.margenPct,
      Segmento: scored.grupo,
      Perfil: M.nombres_perfiles[scored.grupo],
      DistanciaCentro: scored.dist,
      DistanciaAlta: scored.dist > M.umbral_distancia ? 1 : 0,
      VersionModelo: M.version,
      KModelo: M.k,
      Categoria: row.Categoria ?? "",
      Anio: row.Anio ?? "",
      Canal: row.Canal ?? "",
    });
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

  $("batch-results").hidden = false;
  $("batch-error").hidden = true;
  $("btn-download").disabled = false;
}

function showBatchError(msg) {
  $("batch-error").hidden = false;
  $("batch-error").textContent = msg;
  $("batch-results").hidden = true;
  $("btn-download").disabled = true;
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
    "MargenBruto",
    "MargenPct",
    "Segmento",
    "Perfil",
    "DistanciaCentro",
    "DistanciaAlta",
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
  $("btn-sample").addEventListener("click", () => {
    window.location.href = "samples/Wanka_Hogar_Base_Analitica_400.xlsx";
  });
}

document.addEventListener("DOMContentLoaded", init);
