"use client";

import { useState, useMemo, useEffect, useDeferredValue } from "react";
import PricelistTable from "@/components/pricelist-table";
import { latinToCyrillic } from "@/lib/latinToCyrilic";
import { useDebounce } from "@/hooks/use-debounce";

type Item = {
  id: number;
  article: string;
  quantity: string;
  ddv: string;
  regularPrice: number | null;
  specialPrice: number | null;
};

type IndexedItem = Item & {
  _articleLower: string;
  _articleLatin: string; // cyrillic → latin optional if you want both ways
  _idStr: string;
};

export default function PricelistPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [data, setData] = useState<IndexedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/pricelist")
      .then((r) => r.json())
      .then((json) => {
        const items: IndexedItem[] = (json.items ?? []).map((it: Item) => ({
          ...it,
          _articleLower: it.article.toLowerCase(),
          _articleLatin: latinToCyrillic(it.article.toLowerCase()), // or cyrillicToLatin if you prefer
          _idStr: String(it.id),
        }));
        setData(items);
      })
      .finally(() => setLoading(false));
  }, []);

  // 1️⃣ debounce typing
  const debounced = useDebounce(searchTerm, 180);

  // 2️⃣ defer the debounced value
  const deferredQuery = useDeferredValue(debounced);

  const filteredData = useMemo(() => {
    const q = deferredQuery.toLowerCase();
    const qCyr = latinToCyrillic(q);

    return data.filter(
      (it) =>
        it._articleLower.includes(q) ||
        it._articleLower.includes(qCyr) ||
        it._idStr.includes(q)
    );
  }, [data, deferredQuery]);

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20" style={{ margin: "auto" }}>
        <h1 className="text-5xl md:text-6xl font-black mb-6 text-black text-pretty">
          Ценовник
        </h1>
        <p className="text-lg text-gray-700 mb-8 font-medium">
          Преглед на сите производи и цени
        </p>

        {/* Sticky toolbar: search + count */}
        <div className="sticky top-38  z-40 -mx-6 mb-6 px-6 py-4 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-black/10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <input
              type="text"
              placeholder={loading ? "Вчитување..." : "Пребарај артикли..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              disabled={loading}
              className="w-full px-6 py-4 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-black font-medium text-lg disabled:opacity-60"
            />

            <div className="text-sm text-gray-600 font-semibold shrink-0">
              Пронајдени {filteredData.length.toLocaleString("mk-MK")} артикли
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-x-auto rounded-sm border-2 border-black shadow-lg">
          {loading ? <TableSkeleton /> : <PricelistTable data={filteredData} />}
        </div>
      </div>
    </main>
  );
}

/** Minimal, modern skeleton while data loads */
function TableSkeleton() {
  return (
    <div className="animate-pulse">
      {/* header bar */}
      <div className="h-12 bg-black" />
      {/* rows */}
      <div className="divide-y divide-black/10">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="grid grid-cols-6 gap-4 px-4 py-4">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded col-span-2" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
