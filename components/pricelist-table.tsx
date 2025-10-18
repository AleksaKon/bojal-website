// components/pricelist-table.tsx
"use client";
import { fmtMKD } from "@/lib/format";
import { TableVirtuoso, TableComponents } from "react-virtuoso";

type Item = {
  id: number;
  article: string;
  quantity: string;
  ddv: string;
  regularPrice: number | null;
  specialPrice: number | null;
};

const components: TableComponents<Item> = {
  Table: (props) => <table {...props} className="w-full border-collapse" />,
  TableHead: (props) => <thead {...props} className="bg-black text-white" />,
  TableRow: (props) => <tr {...props} className="border-t border-black/10" />,
  TableBody: (props) => <tbody {...props} className="bg-white" />,
};

export default function PricelistTable({ data }: { data: Item[] }) {
  return (
    <TableVirtuoso
      useWindowScroll
      data={data}
      components={components}
      fixedHeaderContent={() => <tr></tr>}
      itemContent={(_, item) => (
        <>
          <td className="px-4 py-3">{item.id}</td>
          <td className="px-4 py-3">{item.article}</td>
          <td className="px-4 py-3">{item.quantity}</td>
          <td className="px-4 py-3">{item.ddv}</td>
          <td className="px-4 py-3 text-right">{fmtMKD(item.regularPrice)}</td>
          <td className="px-4 py-3 text-right">{fmtMKD(item.specialPrice)}</td>
        </>
      )}
    />
  );
}
