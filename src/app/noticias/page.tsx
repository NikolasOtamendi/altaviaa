"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2, Search, Newspaper } from "lucide-react";
import { useNoticias } from "@/hooks/use-gov-data";
import { CATEGORIAS_NOTICIA } from "@/lib/types";
import NewsCard from "@/components/site/NewsCard";

function ListaNoticias() {
  const params = useSearchParams();
  const buscaInicial = params.get("q") ?? "";
  const { dados: noticias, demonstracao } = useNoticias();
  const [busca, setBusca] = useState(buscaInicial);
  const [categoria, setCategoria] = useState<string>("Todas");

  // Sincroniza o campo de busca quando a URL muda (padrão de estado derivado)
  const [paramAnterior, setParamAnterior] = useState(buscaInicial);
  if (buscaInicial !== paramAnterior) {
    setParamAnterior(buscaInicial);
    setBusca(buscaInicial);
  }

  const categoriasExistentes = useMemo(() => {
    if (!noticias) return [] as string[];
    const usadas = new Set(noticias.map((n) => n.categoria));
    return CATEGORIAS_NOTICIA.filter((c) => usadas.has(c));
  }, [noticias]);

  const filtradas = useMemo(() => {
    if (!noticias) return [];
    const termo = busca.trim().toLowerCase();
    return noticias.filter((n) => {
      const combinaCategoria =
        categoria === "Todas" || n.categoria === categoria;
      const combinaBusca =
        !termo ||
        n.titulo.toLowerCase().includes(termo) ||
        n.resumo.toLowerCase().includes(termo) ||
        (n.conteudo ?? "").toLowerCase().includes(termo);
      return combinaCategoria && combinaBusca;
    });
  }, [noticias, busca, categoria]);

  return (
    <div>
      {/* Busca e filtros */}
      <div className="rounded-lg border border-border bg-muted/40 p-4">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <label htmlFor="busca-noticias" className="sr-only">
              Buscar notícias
            </label>
            <input
              id="busca-noticias"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar notícias por palavra-chave…"
              className="h-11 w-full rounded-md border border-input bg-white pl-9 pr-3 text-sm shadow-sm"
            />
          </div>
        </form>
        <div
          className="mt-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por categoria"
        >
          <button
            type="button"
            onClick={() => setCategoria("Todas")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              categoria === "Todas"
                ? "bg-gov-blue text-white"
                : "border border-border bg-card text-foreground hover:border-gov-blue"
            }`}
          >
            Todas
          </button>
          {categoriasExistentes.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoria(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                categoria === c
                  ? "bg-gov-blue text-white"
                  : "border border-border bg-card text-foreground hover:border-gov-blue"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Resultado */}
      {noticias === null ? (
        <div className="mt-8 flex items-center justify-center gap-2 py-16 text-muted-foreground">
          <Loader2 className="size-5 animate-spin" aria-hidden />
          <span className="text-sm">Carregando notícias…</span>
        </div>
      ) : filtradas.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-border bg-muted/40 p-10 text-center">
          <Newspaper
            className="mx-auto size-10 text-muted-foreground/40"
            aria-hidden
          />
          <p className="mt-3 font-bold">Nenhuma notícia encontrada</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {noticias.length === 0
              ? "As notícias publicadas pela Administração aparecerão aqui."
              : "Tente outro termo de busca ou categoria."}
          </p>
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm text-muted-foreground" role="status">
            {filtradas.length}{" "}
            {filtradas.length === 1 ? "notícia" : "notícias"} encontrada
            {filtradas.length === 1 ? "" : "s"}
            {busca.trim() ? ` para “${busca.trim()}”` : ""}
            {demonstracao ? " · conteúdo de demonstração" : ""}.
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtradas.map((noticia) => (
              <NewsCard key={noticia.id} noticia={noticia} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function NoticiasPage() {
  return (
    <div className="container-gov py-10">
      <nav
        aria-label="Trilha de navegação"
        className="mb-4 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-gov-blue hover:underline">
          Início
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-foreground">Notícias</span>
      </nav>
      <div className="mb-8 border-b-2 border-gov-gold pb-5">
        <h1 className="text-3xl font-extrabold text-gov-navy">Notícias</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Acompanhe as notícias e os comunicados oficiais do Governo da
          República de Altávia.
        </p>
      </div>
      <Suspense
        fallback={
          <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
            <Loader2 className="size-5 animate-spin" aria-hidden />
            <span className="text-sm">Carregando notícias…</span>
          </div>
        }
      >
        <ListaNoticias />
      </Suspense>
    </div>
  );
}
