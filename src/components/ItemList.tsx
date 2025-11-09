import type { Item } from "@/lib/schema";
import { formatBRL } from "@/lib/money";

type Props = {
  items?: Item[];
  onDelete: (id: string) => Promise<void>;
};

export default function ItemList({ items = [], onDelete }: Props) {
  const safe = Array.isArray(items) ? items : [];
  return (
    <ul className="divide-y mt-4">
      {safe.map((it) => (
        <li key={it.id} className="flex justify-between items-center py-2">
          <span>
            {it.name}{" "}
            <span className="text-gray-500">
              x{it.quantity} - {formatBRL(it.price)}
            </span>
          </span>
          <button
            className="text-red-600 hover:bg-red-900 hover:text-white p-2 cursor-pointer rounded"
            onClick={() => onDelete(it.id)}
          >
            Remover
          </button>
        </li>
      ))}
      {safe.length === 0 && <li className="text-gray-500 py-2">Sem itens</li>}
    </ul>
  );
}
