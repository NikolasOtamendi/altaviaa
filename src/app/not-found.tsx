import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NaoEncontrada() {
  return (
    <div className="container-gov flex items-center justify-center py-20">
      <div className="text-center">
        <Image
          src="/images/brasao.svg"
          alt="Brasão da República de Altávia"
          width={80}
          height={80}
          className="mx-auto size-20 opacity-90"
        />
        <p className="mt-6 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
          <SearchX className="size-4" aria-hidden />
          Página não encontrada
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-gov-navy">
          Erro 404
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          O endereço solicitado não existe no Portal do Governo da República de
          Altávia. Verifique o link ou volte à página inicial.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-md bg-gov-blue px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-gov-interactive"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Voltar à página inicial
        </Link>
      </div>
    </div>
  );
}
