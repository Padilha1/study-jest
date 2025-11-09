/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from "next/server";
import { NewItemSchema } from "@/lib/schema";
import { randomUUID } from "crypto";

let DB: any[] = [];

export async function GET() {
  return NextResponse.json(DB, { status: 200 });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = NewItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid body" }, { status: 400 });
  }
  const item = { id: randomUUID(), ...parsed.data };
  DB.push(item);
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const before = DB.length;
  DB = DB.filter((i) => i.id !== id);
  return new NextResponse(null, { status: before === DB.length ? 404 : 204 });
}
