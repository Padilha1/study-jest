import HomeClient from "@/components/Home";
import { Item } from "@/lib/schema";
import { getBaseUrl } from "@/lib/base-url";

async function getInitialItems(): Promise<Item[]> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/api/items`, { cache: "no-store" });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`GET /api/items falhou: ${res.status} ${txt}`);
  }
  return res.json();
}

export default async function Page() {
  const items = await getInitialItems();
  return <HomeClient initialItems={items} />;
}
