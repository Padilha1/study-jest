"use client";
import { useState } from "react";
import type { NewItem } from "@/lib/schema";

export default function AddItemForm({
  onAdd,
}: {
  onAdd: (d: NewItem) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onAdd({ name, quantity, price: Number(price.replace(",", ".")) });
    setName("");
    setQuantity(1);
    setPrice("");
  };

  return (
    <form onSubmit={submit} className="flex gap-2 items-end">
      <div>
        <label htmlFor="nome" className="block text-sm">
          Nome
        </label>
        <input
          id="nome"
          required
          className="border px-2 py-1 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="qtd" className="block text-sm">
          Quantidade
        </label>
        <input
          id="qtd"
          required
          className="border px-2 py-1 rounded w-16"
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>
      <div>
        <label htmlFor="preco" className="block text-sm">
          Preço
        </label>
        <input
          id="preco"
          required
          className="border px-2 py-1 rounded w-24"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          inputMode="decimal"
          placeholder="12,50"
        />
      </div>
      <button className="bg-black text-white px-3 py-2 rounded hover:bg-black/40 cursor-pointer">
        Adicionar
      </button>
    </form>
  );
}
