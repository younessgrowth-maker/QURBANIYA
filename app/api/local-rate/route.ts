import { NextResponse, type NextRequest } from "next/server";
import { currencyForCountry, getLocalRate } from "@/lib/local-currency";

// Monnaie du visiteur d'après son pays (en-tête posé par Vercel), pour afficher
// un équivalent du prix. Le pays n'est ni enregistré ni renvoyé. Appel séparé
// parce que les pages sont pré-rendues, donc communes à tous les pays.
export async function GET(request: NextRequest) {
  const currency = currencyForCountry(request.headers.get("x-vercel-ip-country"));
  const local = currency ? await getLocalRate(currency) : null;
  return NextResponse.json({ local }, { headers: { "Cache-Control": "private, max-age=3600" } });
}
