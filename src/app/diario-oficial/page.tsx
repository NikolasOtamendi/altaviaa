"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpenText, Loader2, Search } from "lucide-react";
import { useDiario } from "@/hooks/use-gov-data";
import EdicaoCard from "@/components/site/EdicaoCard";

export default function DiarioPage() {
  const { dados: edicoes, demonstracao } = useDiario();
  const [busca, setBusca] = useState("");

  const filtradas = useMemo(() => {
    if (!edicoes) return [];
    const termo = busca.trim().toLowerCase();
    if (!termo) return edicoes;
    return edicoes.filter(
      (e) =>
        e.numero.toLowerCase().includes(termo) ||
        e.titulo.toLowerCase().includes(termo) ||
        e.descricao.toLowerCase().includes(termo)
    );
  }, [edicoes, busca]);

  return (
    <div className="container-gov py-10">
      <nav aria-label="Trilha de navegação" className="mb-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-gov-blue hover:underline">
          Início
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-foreground">Diário Oficial</span>
      </nav>

      <div className="mb-8 border-b-2 border-gov-gold pb-5">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-gov-navy">
          <BookOpenText className="size-8 text-gov-blue" aria-hidden />
          Diário Oficial da República de Altávia
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          O Diário Oficial é o veículo de comunicação dos atos do Poder
          Executivo, publicando leis, decretos, portarias, nomeações e demais
          atos administrativos de eficácia nacional.
        </p>
      </div>

      <div className="mb-8 max-w-md">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <label htmlFor="busca-diario" className="sr-only">
            Buscar edições
          </label>
          <input
            id="busca-diario"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por número ou assunto…"
            className="h-11 w-full rounded-md border border-input bg-white pl-9 pr-3 text-sm shadow-sm"
          />
        </div>
      </div>

      {edicoes === null ? (
        <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
          <Loader2 className="size-5 animate-spin" aria-hidden />
          <span className="text-sm">Carregando edições…</span>
        </div>
      ) : filtradas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-muted/40 p-10 text-center">
          <BookOpenText className="mx-auto size-10 text-muted-foreground/40" aria-hidden />
          <p className="mt-3 font-bold">
            {edicoes.length === 0
              ? "Nenhuma edição publicada"
              : "Nenhuma edição encontrada"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {edicoes.length === 0
              ? "As edições do Diário Oficial publicadas pela Administração aparecerão aqui."
              : "Tente outro termo de busca."}
          </p>
        </div>
      ) : (
        <div>
          {demonstracao && (
            <p className="mb-4 text-right text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              conteúdo de demonstração
            </p>
          )}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtradas.map((edicao) => (
              <EdicaoCard key={edicao.id} edicao={edicao} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
