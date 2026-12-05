#!/usr/bin/env python3
"""Pruebas de los tres escenarios de negocio (espejo de la lógica de app.js)."""
from __future__ import annotations

import math
from datetime import datetime, timedelta
from openpyxl import load_workbook

M_MEAN = [5.876579962770781, 0.03769662921348315, 0.25426468191426144]
M_SCALE = [1.2765484088753059, 0.026325065807351628, 0.08885981374439099]
CENTROS = [
    [0.9378091978318773, -0.6722349468369091, -0.859414383082475],
    [-0.7975962794396646, -0.7548145331288131, 0.8512459449513232],
    [1.1678809531458758, 1.1712328765617857, -1.3100567662557072],
    [-0.5098091959316372, 0.9771836319935018, 0.4632708427659033],
]
MAPA = {0: "G2", 1: "G4", 2: "G1", 3: "G3"}
UMBRAL = 1.2643216563069752


def score_line(venta, costo, desc):
    raw = [math.log1p(venta), desc, (venta - costo) / venta]
    x = [(n - M_MEAN[i]) / M_SCALE[i] for i, n in enumerate(raw)]
    ds = [math.hypot(*[a[i] - x[i] for i in range(3)]) for a in CENTROS]
    dist = min(ds)
    grupo = MAPA[ds.index(dist)]
    return grupo, dist, raw[2], venta - costo


def load_datos(path):
    wb = load_workbook(path, data_only=True)
    ws = wb["Datos_400"] if "Datos_400" in wb.sheetnames else wb[wb.sheetnames[0]]
    headers = [c.value for c in next(ws.iter_rows(min_row=1, max_row=1))]
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        d = dict(zip(headers, row))
        if d.get("IdRegistro") in (None, ""):
            continue
        if "IncluirAnalisis" in d and d.get("IncluirAnalisis") not in (1, 1.0, "1"):
            continue
        rows.append(d)
    return rows


def prepare(rows):
    prepared, accounting = [], []
    for r in rows:
        cant = float(r["Cantidad"])
        venta = float(r["VentaNetaSinIGV"])
        costo = float(r["CostoVenta"])
        desc = float(r["DescuentoPct"])
        accounting.append(
            {
                "IdRegistro": str(r["IdRegistro"]),
                "venta": venta,
                "costo": costo,
                "fecha": r.get("Fecha"),
                "sede": str(r.get("DistritoSede") or r.get("Sede") or ""),
                "positiva": cant > 0 and venta > 0 and costo > 0,
            }
        )
        if not (cant > 0 and venta > 0 and costo > 0):
            continue
        g, dist, margen, util = score_line(venta, costo, desc)
        prepared.append(
            {
                "IdRegistro": str(r["IdRegistro"]),
                "Producto": r.get("Producto") or "",
                "Categoria": r.get("Categoria") or "",
                "Segmento": g,
                "DistanciaCentro": dist,
                "DistanciaAlta": 1 if dist > UMBRAL else 0,
                "VentaNetaSinIGV": venta,
                "CostoVenta": costo,
                "MargenBruto": util,
                "MargenPct": margen,
                "DescuentoPct": desc,
            }
        )
    return prepared, accounting


def signals(rows, cat_mins):
    out = []
    for r in rows:
        poco = r["DistanciaAlta"] == 1
        cat = (r.get("Categoria") or "").strip()
        min_v = cat_mins.get(cat)
        bajo = min_v is not None and r["MargenPct"] < min_v
        out.append({**r, "VentaPocoHabitual": poco, "MargenBajoMinimo": bajo, "RequiereRevision": poco or bajo})
    return out


def main():
    errors = []

    # 1. Carga exposición
    prep, _ = prepare(load_datos("samples/Wanka_Hogar_Exposicion_20.xlsx"))
    assert len(prep) == 20, f"esperaba 20, hay {len(prep)}"
    alta = [r for r in prep if r["DistanciaAlta"]]
    ids_alta = sorted(r["IdRegistro"] for r in alta)
    if ids_alta != ["EXP-009", "EXP-017"]:
        errors.append(f"Alertas modelo: {ids_alta}")
    exp9 = next(r for r in prep if r["IdRegistro"] == "EXP-009")
    if exp9["Producto"] != "Lavadora 15 kg":
        errors.append("EXP-009 producto")
    if abs(exp9["VentaNetaSinIGV"] - 1460) > 0.01:
        errors.append("EXP-009 venta")
    if abs(exp9["CostoVenta"] - 1416.20) > 0.01:
        errors.append("EXP-009 costo")
    if abs(exp9["MargenBruto"] - 43.80) > 0.01:
        errors.append(f"EXP-009 util {exp9['MargenBruto']}")

    # Sin mínimos: solo 2 en cola
    sig = signals(prep, {})
    review = [r for r in sig if r["RequiereRevision"]]
    if sorted(r["IdRegistro"] for r in review) != ["EXP-009", "EXP-017"]:
        errors.append(f"Cola sin mínimos: {[r['IdRegistro'] for r in review]}")

    # 3. Mínimo 15% Refrigeración
    sig2 = signals(prep, {"Refrigeración": 0.15})
    review2 = [r for r in sig2 if r["RequiereRevision"]]
    ids2 = sorted(r["IdRegistro"] for r in review2)
    exp1 = next(r for r in sig2 if r["IdRegistro"] == "EXP-001")
    if not (exp1["MargenBajoMinimo"] and not exp1["VentaPocoHabitual"] and exp1["Segmento"] == "G1"):
        errors.append(f"EXP-001 motivos {exp1}")
    if abs(exp1["DistanciaCentro"] - 0.213) > 0.01:
        errors.append(f"EXP-001 dist {exp1['DistanciaCentro']}")
    kmeans = sum(1 for r in sig2 if r["VentaPocoHabitual"])
    if kmeans != 2:
        errors.append(f"kmeans count {kmeans}")
    # EXP-017 debe figurar una sola vez con ambos motivos
    exp17 = [r for r in review2 if r["IdRegistro"] == "EXP-017"]
    if len(exp17) != 1 or not (exp17[0]["VentaPocoHabitual"] and exp17[0]["MargenBajoMinimo"]):
        errors.append(f"EXP-017 dual {exp17}")
    if "EXP-001" not in ids2 or "EXP-009" not in ids2 or "EXP-017" not in ids2:
        errors.append(f"cola con mínimo {ids2}")

    # 4. Piloto insuficiente
    _, acc_ins = prepare(load_datos("samples/Wanka_Hogar_Piloto_Insuficiente.xlsx"))
    with_fecha = [a for a in acc_ins if a["fecha"]]
    if with_fecha:
        errors.append("piloto insuficiente debería carecer de fechas")

    # 4b. Piloto comparable + NC sin duplicar
    _, acc = prepare(load_datos("samples/Wanka_Hogar_Piloto_Comparable.xlsx"))
    huanca = [a for a in acc if "Huancayo" in a["sede"]]
    ref_start = datetime(2025, 1, 6)
    ref_end = ref_start + timedelta(days=27)
    int_start = datetime(2025, 2, 3)
    int_end = int_start + timedelta(days=27)

    def in_range(f, a, b):
        if not isinstance(f, datetime):
            return False
        f = datetime(f.year, f.month, f.day)
        return a <= f <= b

    ref = [a for a in huanca if in_range(a["fecha"], ref_start, ref_end)]
    interv = [a for a in huanca if in_range(a["fecha"], int_start, int_end)]
    assert ref and interv, (len(ref), len(interv))
    # NC must be in intervention
    nc = [a for a in interv if a["IdRegistro"] == "PIL-NC01"]
    if not nc or nc[0]["venta"] >= 0:
        errors.append(f"NC missing/sign {nc}")

    def totals(rows):
        venta = sum(r["venta"] for r in rows)
        costo = sum(r["costo"] for r in rows)
        util = venta - costo
        return venta, util, util / venta if venta else None

    rv, ru, rm = totals(ref)
    iv, iu, im = totals(interv)
    # Reload same file must not double — we only use one prepare()
    _, acc2 = prepare(load_datos("samples/Wanka_Hogar_Piloto_Comparable.xlsx"))
    if len(acc2) != len(acc):
        errors.append("duplicación al recargar")

    print("ref", len(ref), "venta", round(rv, 2), "util", round(ru, 2), "margen", round(rm * 100, 2))
    print("int", len(interv), "venta", round(iv, 2), "util", round(iu, 2), "margen", round(im * 100, 2))
    print("delta margen pp", round((im - rm) * 100, 2), "util var %", round((iu - ru) / abs(ru) * 100, 2))

    # Compat: base 400 assigns positives
    prep400, _ = prepare(load_datos("samples/Wanka_Hogar_Base_Analitica_400.xlsx"))
    if len(prep400) < 300:
        errors.append(f"base 400 assignments {len(prep400)}")

    if errors:
        print("FAIL")
        for e in errors:
            print(" -", e)
        raise SystemExit(1)
    print("OK all logic tests")


if __name__ == "__main__":
    main()
