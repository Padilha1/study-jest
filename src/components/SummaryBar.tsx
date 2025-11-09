import { calcTotal, formatBRL } from "@/lib/money";
import type { Item } from "@/lib/schema";

export default function SummaryBar({ items = [] }: { items?: Item[] }) {
  const safe = Array.isArray(items) ? items : [];
  const total = calcTotal(safe);
  return (
    <div className="mt-4 p-3 bg-gray-50 rounded border">
      Total: <strong>{formatBRL(total)}</strong> | Itens: {safe.length}
    </div>
  );
}
