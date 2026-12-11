import { NextResponse } from "next/server";
import { getAndarLiveData } from "@/lib/andar-live";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getAndarLiveData({ noStore: true });

  if (!data) {
    return NextResponse.json(
      { error: "No se pudo conectar con los datos en tiempo real de Andar IA." },
      { status: 503 }
    );
  }

  console.log("[FI-LOG-03] GET /api/live-data OK", {
    season: data.seasonName,
    syncedAt: data.syncedAt,
    tournaments: data.totals?.tournaments,
  });

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
