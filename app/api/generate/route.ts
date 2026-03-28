import { NextResponse } from "next/server";
import { generateScript } from "@/lib/generate";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { selections, extras } = body as { selections: string[]; extras: string };

    if (!selections || selections.length === 0) {
      return NextResponse.json({ error: "No tools selected" }, { status: 400 });
    }

    const result = generateScript(selections, extras || "");
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
