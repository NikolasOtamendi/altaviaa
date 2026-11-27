"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarDays, User, Share2, Loader2, Newspaper } from "lucide-react";
import { formatarData } from "@/lib/firebase";
import { useNoticias } from "@/hooks/use-gov-data";
import NewsCard, { BadgeCategoria } from "@/components/site/NewsCard";
import { useToast } from "@/hooks/use-toast";

function NoticiaDetalhe() {
  const params = useParams<{ id: string }>();
  const { dados: noticias } = useNoticias();
  const { toast } = useToast();

  const noticia = useMemo(
    () => noticias?.find((n) => n.id === params.id) ?? null,
    [noticias, params.id]
  );

  const relacionadas = useMemo(() => {
    if (!noticias || !noticia) return [];
    return noticias
      .filter(
        (n) => n.id !== noticia.id && n.categoria === noticia.categoria
      )
      .slice(0, 3);
  }, [noticias, noticia]);

  if (noticias === null) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" aria-hidden />
        <span className="text-sm">Carregando notícia…</span>
      </div>
    );
  }

  if (!noticia) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/40 p-10 text-center">
        <Newspaper className="mx-auto size-10 text-muted-foreground/40" aria-hidden />
        <p className="mt-3 font-bold">Notícia não encontrada</p>
        <p className="mt-1 text-sm text-muted-foreground">
          O conteúdo pode ter sido removido pela Administração.
        </p>
        <Link
          href="/noticias"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Voltar para as notícias
        </Link>
      </div>
    );
  }

  const paragrafos = (noticia.conteudo ?? "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  async function compartilhar() {
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title: noticia!.titulo, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link copiado",
          description: "O endereço da notícia foi copiado para a área de transferência.",
        });
      }
    } catch {
      /* usuário cancelou */
    }
  }

  return (
    <div>
      <article className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <BadgeCategoria categoria={noticia.categoria} />
          {noticia.destaque && (
            <span className="rounded-sm bg-gov-gold px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-gov-navy">
              Destaque
            </span>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-gov-navy sm:text-4xl">
          {noticia.titulo}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden />
            <time dateTime={new Date(noticia.publicadoEm).toISOString()}>
              {formatarData(noticia.publicadoEm)}
            </time>
          </span>
          {noticia.autor && (
            <span className="flex items-center gap-1.5">
              <User className="size-4" aria-hidden />
              {noticia.autor}
            </span>
          )}
          <button
            type="button"
            onClick={compartilhar}
            className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-gov-blue hover:text-gov-blue"
          >
            <Share2 className="size-3.5" aria-hidden />
            Compartilhar
          </button>
        </div>

        {noticia.resumo && (
          <p className="mt-6 border-l-4 border-gov-gold pl-4 text-base font-medium leading-7 text-foreground/90">
            {noticia.resumo}
          </p>
        )}

        {noticia.imagemUrl && (
          <img
            src={noticia.imagemUrl}
            alt=""
            className="mt-6 w-full rounded-lg border border-border"
          />
        )}

        <div className="documento-noticia mt-6 space-y-5">
          {paragrafos.map((paragrafo, i) => (
            <p key={i} className="text-base leading-8 text-foreground/90">
              {paragrafo}
            </p>
          ))}
        </div>
      </article>

      {relacionadas.length > 0 && (
        <section
          aria-labelledby="relacionadas"
          className="mx-auto mt-14 max-w-5xl border-t border-border pt-8"
        >
          <h2
            id="relacionadas"
            className="mb-5 text-lg font-extrabold text-gov-navy"
          >
            Notícias relacionadas
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((n) => (
              <NewsCard key={n.id} noticia={n} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function NoticiaDetalhePage() {
  return (
    <div className="container-gov py-10">
      <nav aria-label="Trilha de navegação" className="mb-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-gov-blue hover:underline">
          Início
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/noticias" className="hover:text-gov-blue hover:underline">
          Notícias
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-semibold text-foreground">Detalhe</span>
      </nav>
      <Suspense
        fallback={
          <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
            <Loader2 className="size-5 animate-spin" aria-hidden />
            <span className="text-sm">Carregando notícia…</span>
          </div>
        }
      >
        <NoticiaDetalhe />
      </Suspense>
    </div>
  );
}
