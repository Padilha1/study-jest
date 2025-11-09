"use client";

import { useState } from "react";
import type { Item, NewItem } from "@/lib/schema";
import SummaryBar from "./SummaryBar";
import ItemList from "./ItemList";
import AddItemForm from "./AddItemForm";

export default function HomeClient({
  initialItems = [],
}: {
  initialItems?: Item[];
}) {
  const [items, setItems] = useState<Item[]>(initialItems);

  const refresh = async () => {
    const res = await fetch("/api/items");
    const data = (await res.json()) as Item[];
    setItems(Array.isArray(data) ? data : []);
  };

  const onAdd = async (data: NewItem) => {
    if (!data) return alert("Campos faltando.");
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    await refresh();
  };

  const onDelete = async (id: string) => {
    await fetch(`/api/items?id=${id}`, { method: "DELETE" });
    await refresh();
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <AddItemForm onAdd={onAdd} />
      <SummaryBar items={items} />
      <ItemList items={items} onDelete={onDelete} />
    </div>
  );
}
