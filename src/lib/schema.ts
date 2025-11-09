import { z } from "zod";

export const ItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  quantity: z.number().int().positive(),
  price: z.number().nonnegative(),
});

export type Item = z.infer<typeof ItemSchema>;

export const NewItemSchema = ItemSchema.omit({ id: true });
export type NewItem = z.infer<typeof NewItemSchema>;
