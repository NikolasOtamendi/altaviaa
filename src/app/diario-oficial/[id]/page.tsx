"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, Printer, Loader2, BookOpenText } from "lucide-react";
import { formatarDataISO, formatarData } from "@/lib/firebase";
import { useDiario } from "@/hooks/use-gov-data";

function EdicaoDetalhe() {
  const params = useParams<{ id: string }>();
  const { dados: edicoes } = useDiario();

  const edicao = useMemo(
    () => edicoes?.find((e) => e.id === params.id) ?? null,
    [edicoes, params.id]
  );

  if (edicoes === null) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" aria-hidden />
        <span className="text-sm">Carregando edição…</span>
      </div>
    );
  }

  if (!edicao) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/40 p-10 text-center">
        <BookOpenText className="mx-auto size-10 text-muted-foreground/40" aria-hidden />
        <p className="mt-3 font-bold">Edição não encontrada</p>
        <p className="mt-1 text-sm text-muted-foreground">
          O documento pode ter sido removido pela Administração.
        </p>
        <Link
          href="/diario-oficial"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Voltar ao acervo do Diário Oficial
        </Link>
      </div>
    );
  }

  const paragrafos = (edicao.conteudo ?? "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/diario-oficial"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Voltar ao acervo
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-gov-blue hover:text-gov-blue"
        >
          <Printer className="size-4" aria-hidden />
          Imprimir / Salvar PDF
        </button>
      </div>

      {/* Documento oficial */}
      <article className="documento-oficial rounded-lg border border-border bg-white p-8 shadow-md sm:p-12">
        <header className="border-b-2 border-gov-gold pb-6 text-center">
          <Image
            src="/images/brasao.svg"
            alt="Brasão da República de Altávia"
            width={80}
            height={80}
            className="mx-auto size-20"
          />
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-gov-navy">
            República de Altávia
          </p>
          <h1 className="mt-1 text-2xl font-bold uppercase tracking-wide text-gov-blue sm:text-3xl">
            Diário Oficial da República
          </h1>
          <p className="mt-3 text-base font-semibold text-foreground">
            Edição {edicao.numero} — {formatarDataISO(edicao.data)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Nova Alvorada — Capital da República de Altávia · Publicado em{" "}
            {formatarData(edicao.publicadoEm)}
          </p>
        </header>

        <div className="pt-8">
          <h2 className="text-center text-lg font-bold uppercase tracking-wide">
            {edicao.titulo}
          </h2>
          {edicao.descricao && (
            <p className="mt-4 text-center text-sm italic text-muted-foreground">
              {edicao.descricao}
            </p>
          )}
          <div className="mt-8">
            {paragrafos.map((paragrafo, i) => (
              <p key={i}>{paragrafo}</p>
            ))}
          </div>
        </div>

        <footer className="mt-10 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          Documento publicado no Diário Oficial da República de Altávia —
          veículo oficial de comunicação do Poder Executivo.
        </footer>
      </article>
    </div>
  );
}

export default function EdicaoDetalhePage() {
  return (
    <div className="container-gov py-10">
      <nav aria-label="Trilha de navegação" className="mb-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-gov-blue hover:underline">
          Início
        </Link>
        <span className="mx-1.5">/</span>
        <Link
          href="/diario-oficial"
          className="hover:text-gov-blue hover:underline"
        >
          Diário Oficial
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-foreground">Edição</span>
      </nav>
      <Suspense
        fallback={
          <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
            <Loader2 className="size-5 animate-spin" aria-hidden />
            <span className="text-sm">Carregando edição…</span>
          </div>
        }
      >
        <EdicaoDetalhe />
      </Suspense>
    </div>
  );
}
