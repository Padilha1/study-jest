import { calcTotal, formatBRL } from "@/lib/money";

test("calcTotal soma quantity * price", () => {
  const items = [
    { id: "1", name: "Arroz", quantity: 2, price: 10 },
    { id: "2", name: "Feijão", quantity: 1, price: 8.5 },
  ];
  expect(calcTotal(items)).toBeCloseTo(28.5);
});

test("format to BRL price format", () => {
  expect(formatBRL(1234.56)).toContain("R$");
});
