export const fmtMKD = (n?: number | null) => {
  if (n == null) return "Недостапно";
  if (n === 0) return "Недостапно";
  if (!Number.isFinite(n)) return "Недостапно";
  return n.toLocaleString("mk-MK", {
    style: "currency",
    currency: "MKD",
    maximumFractionDigits: 0,
  });
};
