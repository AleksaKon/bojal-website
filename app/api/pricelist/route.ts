// app/api/pricelist/route.ts
import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import * as XLSX from "xlsx";

export const revalidate = 600; // cache 10 min

type Item = {
  id: number;
  article: string;
  quantity: string;
  ddv: string;
  regularPrice: number | null;
  specialPrice: number | null;
};

function toNumber(val: any): number | null {
  if (val == null) return null;
  // handle "1.234,56", "1,234.56", "350", "350 ден", etc.
  let s = String(val).trim().replace(/ден/i, "").trim();
  // replace thousand separators and normalize decimal
  // 1) remove spaces
  s = s.replace(/\s+/g, "");
  // 2) if both , and . exist, assume . is thousand, , is decimal: "1.234,56" -> "1234.56"
  if (s.includes(".") && s.includes(","))
    s = s.replace(/\./g, "").replace(",", ".");
  // 3) otherwise, just swap comma for dot for decimals
  else s = s.replace(",", ".");
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export async function GET() {
  const buf = await readFile(process.cwd() + "/data/pricelist.xlsx");
  const wb = XLSX.read(buf);
  const ws = wb.Sheets[wb.SheetNames[0]];

  // Read as 2D array to detect the true header row dynamically
  const rows: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

  // Find the row that contains both "Шифра" and "Артикал"
  const headerIdx = rows.findIndex(
    (r) =>
      r.some((c) => String(c).trim() === "Шифра") &&
      r.some((c) => String(c).trim() === "Артикал")
  );
  if (headerIdx === -1) {
    return NextResponse.json(
      { items: [], error: "Header row not found" },
      { status: 500 }
    );
  }

  const headers = rows[headerIdx].map((h) => String(h).trim());
  const dataRows = rows
    .slice(headerIdx + 1)
    .filter((r) => r.some((c) => String(c).trim() !== ""));

  // Convenience: get by header name
  const idx = (name: string) => headers.findIndex((h) => h === name);

  const iId = idx("Шифра");
  const iArt = idx("Артикал");
  const iQty = idx("Мера");
  const iVat = idx("ДДВ");
  // Your file uses Македонски headers:
  const iRegular =
    idx("Продажна Цена") !== -1 ? idx("Продажна Цена") : idx("Редовна Цена");
  const iSpecial = idx("Специјална Цена");

  const items: Item[] = dataRows
    .map((row) => {
      const id = Number(row[iId]);
      const article = String(row[iArt] ?? "").trim();
      if (!id || !article) return null;

      const ddvRaw = row[iVat];
      const ddvNum = Number(String(ddvRaw).replace("%", "").trim());
      return {
        id,
        article,
        quantity: String(row[iQty] ?? "").trim(),
        ddv: Number.isFinite(ddvNum) ? `${ddvNum}%` : "",
        regularPrice: toNumber(row[iRegular]),
        specialPrice: toNumber(row[iSpecial]),
      };
    })
    .filter(Boolean) as Item[];

  return NextResponse.json({ items, count: items.length });
}
