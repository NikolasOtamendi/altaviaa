import Link from "next/link";
import Image from "next/image";
import {
  BookOpenText,
  Building2,
  FileBadge,
  HandCoins,
  Landmark,
  Scale,
  ScrollText,
  Stamp,
  Users,
  ArrowRight,
} from "lucide-react";
import HomeNoticias from "@/components/site/HomeNoticias";
import HomeDiario from "@/components/site/HomeDiario";
import { FATOS_REPUBLICA, MINISTERIOS } from "@/lib/catalog";

const ACESSO_RAPIDO = [
  {
    href: "/servicos/passaporte",
    label: "Passaporte",
    Icon: Stamp,
  },
  {
    href: "/servicos/identidade",
    label: "Identidade Nacional",
    Icon: FileBadge,
  },
  {
    href: "/servicos/bolsa-cidadao",
    label: "Bolsa Cidadão",
    Icon: HandCoins,
  },
  {
    href: "/servicos/certidoes",
    label: "Certidões",
    Icon: ScrollText,
  },
  {
    href: "/servicos/portal-do-emprego",
    label: "Portal do Emprego",
    Icon: Users,
  },
  {
    href: "/servicos/ouvidoria",
    label: "Ouvidoria",
    Icon: Scale,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Seção de notícias */}
      <section
        aria-labelledby="titulo-noticias"
        className="container-gov py-10"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h1
            id="titulo-noticias"
            className="text-2xl font-extrabold text-gov-navy"
          >
            Notícias do Governo
          </h1>
          <Link
            href="/noticias"
            className="text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
          >
            Central de notícias →
          </Link>
        </div>
        <HomeNoticias />
      </section>

      {/* Acesso rápido a serviços */}
      <section
        aria-labelledby="titulo-servicos"
        className="border-y border-border bg-muted/50"
      >
        <div className="container-gov py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="titulo-servicos"
                className="text-2xl font-extrabold text-gov-navy"
              >
                Serviços ao Cidadão
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Acesso rápido aos principais serviços públicos da República.
              </p>
            </div>
            <Link
              href="/servicos"
              className="text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
            >
              Ver todos os serviços →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ACESSO_RAPIDO.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-gov-blue hover:shadow-md"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent text-gov-blue transition-colors group-hover:bg-gov-blue group-hover:text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="text-sm font-bold leading-tight text-foreground">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Diário Oficial */}
      <section aria-labelledby="titulo-diario" className="container-gov py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="titulo-diario"
              className="flex items-center gap-2 text-2xl font-extrabold text-gov-navy"
            >
              <BookOpenText className="size-6 text-gov-blue" aria-hidden />
              Diário Oficial da República
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              O veículo oficial de publicação dos atos do governo altaviano.
            </p>
          </div>
          <Link
            href="/diario-oficial"
            className="text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
          >
            Acervo completo →
          </Link>
        </div>
        <HomeDiario />
      </section>

      {/* Sobre a República */}
      <section
        aria-labelledby="titulo-republica"
        className="border-y border-border bg-gov-navy text-white"
      >
        <div className="container-gov grid items-center gap-10 py-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-lg border-4 border-white/15 shadow-2xl">
              <Image
                src="/images/bandeira.svg"
                alt="Bandeira da República de Altávia"
                width={720}
                height={480}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-5 -right-3 hidden rounded-full bg-white p-2 shadow-lg sm:block">
              <Image
                src="/images/brasao.svg"
                alt="Brasão da República de Altávia"
                width={72}
                height={72}
                className="size-16"
              />
            </div>
          </div>
          <div>
            <h2
              id="titulo-republica"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              A República de Altávia
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-white/80">
              Uma nação soberana guiada pelos princípios da democracia, da
              cidadania e da justiça social. O Poder Executivo trabalha todos
              os dias para oferecer serviços públicos eficientes e manter a
              total transparência diante dos cidadãos.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
              {FATOS_REPUBLICA.map((fato) => (
                <div key={fato.rotulo}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-gov-gold">
                    {fato.rotulo}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-white/90">
                    {fato.valor}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/governo"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-gov-gold px-5 py-2.5 text-sm font-bold text-gov-navy transition-transform hover:scale-[1.02]"
            >
              Conheça o Governo
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Órgãos do Governo */}
      <section
        aria-labelledby="titulo-orgaos"
        className="container-gov py-10"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2
            id="titulo-orgaos"
            className="flex items-center gap-2 text-2xl font-extrabold text-gov-navy"
          >
            <Building2 className="size-6 text-gov-blue" aria-hidden />
            Órgãos do Governo
          </h2>
          <Link
            href="/governo#ministerios"
            className="text-sm font-semibold text-gov-blue hover:underline underline-offset-2"
          >
            Estrutura administrativa →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {MINISTERIOS.map((ministerio) => (
            <Link
              key={ministerio.nome}
              href="/governo#ministerios"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-gov-blue hover:text-gov-blue"
            >
              <Landmark className="size-3.5 text-gov-blue" aria-hidden />
              {ministerio.nome}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
