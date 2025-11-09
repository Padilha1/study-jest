/* eslint-disable @typescript-eslint/no-explicit-any */
import { http, HttpResponse } from "msw";

let db: any[] = [];

export const handlers = [
  http.get("/api/items", () => HttpResponse.json(db, { status: 200 })),

  http.post("/api/items", async ({ request }) => {
    const body = (await request.json()) as Record<string, any>;
    const item = { id: String(db.length + 1), ...body };
    db.push(item);
    return HttpResponse.json(item, { status: 201 });
  }),

  http.delete("/api/items", ({ request }) => {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    const before = db.length;
    db = db.filter((i) => i.id !== id);
    return new HttpResponse(null, { status: before === db.length ? 404 : 204 });
  }),
];
