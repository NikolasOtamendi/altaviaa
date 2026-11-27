import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    portal: "gov.al",
    governo: "República de Altávia",
    status: "online",
    servicos: {
      noticias: "/noticias",
      diarioOficial: "/diario-oficial",
      servicos: "/servicos",
      administracao: "/admin",
    },
  });
}
