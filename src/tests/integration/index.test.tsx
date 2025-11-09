import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HomeClient from "@/components/Home";
import React from "react";

test("fluxo adicionar e remover item", async () => {
  (global as any).fetch = jest
    .fn()
    .mockResolvedValueOnce({ json: async () => ({}) } as any) // POST /api/items
    .mockResolvedValueOnce({
      // GET /api/items
      json: async () => [{ id: "1", name: "Arroz", quantity: 2, price: 10 }],
    } as any)
    .mockResolvedValueOnce({} as any) // DELETE /api/items?id=1
    .mockResolvedValueOnce({ json: async () => [] } as any); // GET

  render(React.createElement(HomeClient, { initialItems: [] }));

  await userEvent.type(screen.getByLabelText(/nome/i), "Arroz");
  await userEvent.type(screen.getByLabelText(/quantidade/i), "2");
  await userEvent.type(screen.getByLabelText(/pre\u00E7o/i), "10,00");
  await userEvent.click(screen.getByRole("button", { name: /adicionar/i }));

  // aparece na lista
  expect(await screen.findByText(/Arroz/i)).toBeInTheDocument();

  // remover
  await userEvent.click(screen.getByRole("button", { name: /remover/i }));
  expect(await screen.findByText(/Sem itens/i)).toBeInTheDocument();
});
