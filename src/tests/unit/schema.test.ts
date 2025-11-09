import { NewItemSchema } from "@/lib/schema";

test("validate new item", () => {
  const ok = NewItemSchema.safeParse({
    name: "Leite",
    quantity: 1,
    price: 4.2,
  });
  expect(ok.success).toBe(true);

  const bad = NewItemSchema.safeParse({ name: "", quantity: 0, price: -1 });
  expect(bad.success).toBe(false);
});
