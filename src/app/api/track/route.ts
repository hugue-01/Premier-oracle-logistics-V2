import { NextResponse, type NextRequest } from "next/server";
import { lookup, parseIds } from "@/lib/tracking";

/**
 * GET /api/track?id=PO-1,PO-2
 * JSON tracking lookup for integrations (e.g. a WhatsApp bot). Returns only what the tracking page shows.
 * Add rate limiting at the edge (Vercel Firewall) before exposing real shipment data.
 */
export async function GET(req: NextRequest) {
  const ids = parseIds(req.nextUrl.searchParams.get("id"));
  if (!ids.length) {
    return NextResponse.json({ error: "Add one or more tracking numbers as ?id=PO-123,PO-456" }, { status: 400 });
  }
  const results = await lookup(ids);
  return NextResponse.json(
    { results: results.map((r) => ({ id: r.id, found: !!r.shipment, shipment: r.shipment })) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
