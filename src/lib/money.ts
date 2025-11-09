import type { Item } from "./schema";

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const calcTotal = (items: Item[]) =>
  items.reduce((acc, it) => acc + it.quantity * it.price, 0);
