# gov.al — Portal do Governo da República de Altávia

> O Governo Eficiente, com Tecnologia em foco.

Portal oficial do Governo da República de Altávia, no estilo do **gov.br**: notícias, Diário Oficial da República, serviços ao cidadão e informações institucionais, com painel administrativo para publicação de conteúdo.

## Funcionalidades

- **Página inicial** no padrão gov.br, com notícia em destaque, últimas notícias, acesso rápido a serviços e últimas edições do Diário Oficial
- **Notícias** — central de notícias com busca e filtro por categoria + página de detalhe de cada notícia (`/noticias`, `/noticias/[id]`)
- **Diário Oficial da República** — acervo de edições com visualização em formato de documento oficial e impressão em PDF (`/diario-oficial`, `/diario-oficial/[id]`)
- **Governo** — poderes da República, ministérios, símbolos nacionais e acesso à informação (`/governo`)
- **Serviços ao Cidadão** — catálogo com requisitos e etapas de cada serviço (`/servicos`, `/servicos/[slug]`)
- **Contato / Ouvidoria** — formulário que registra as mensagens no banco de dados (`/contato`)
- **Painel administrativo** (`/admin`) — área restrita por senha para:
  - publicar, editar e excluir **notícias** (com opção de destaque na página inicial)
  - publicar, editar e excluir **edições do Diário Oficial**
  - acompanhar as **mensagens** recebidas pela Ouvidoria
- **Acessibilidade** — modo alto contraste, link "ir para o conteúdo", navegação por teclado e HTML semântico

## Tecnologia

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) + componentes shadcn/ui
- [Firebase Realtime Database](https://firebase.google.com/docs/database) — armazena notícias, edições do Diário Oficial e mensagens (atualização em tempo real)
- Identidade visual da República de Altávia: azul `#0048A8`, dourado `#E8B800` e navy `#071D41`, extraídos da Bandeira e do Brasão nacionais (arquivos oficiais em `public/images/`)

## Como executar

```bash
npm install   # ou bun install
npm run dev   # ou bun run dev
```

Acesse http://localhost:3000.

## Configuração

A configuração do Firebase fica em `src/lib/firebase.ts`. As variáveis de ambiente a seguir são opcionais — se ausentes, o app usa a configuração oficial da República:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_ADMIN_PASSWORD=...   # senha do painel /admin (padrão: altavia2024)
```

> Altere a senha padrão definindo `NEXT_PUBLIC_ADMIN_PASSWORD` na Vercel
> (*Settings → Environment Variables*) antes de uso real.

### Regras do Firebase Realtime Database

Para o portal funcionar em modo demonstração (leitura pública, escrita pelo
painel), utilize as regras abaixo em **Console do Firebase → Realtime Database → Regras**:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

> ⚠️ Importante: o banco entregue está em **modo bloqueado** (leitura e
> escrita negadas). Sem aplicar as regras acima, o portal público exibe
> conteúdo de demonstração e o painel administrativo não consegue salvar.

Para produção, restrinja a escrita com autenticação do Firebase.

Enquanto o banco estiver inacessível, o portal exibe **conteúdo institucional
de demonstração** em todas as páginas; assim que as regras forem liberadas, o
conteúdo real publicado pela Administração o substitui automaticamente.

## Estrutura de dados (Realtime Database)

```
noticias/{id}        → { titulo, resumo, conteudo, categoria, autor, imagemUrl, destaque, publicadoEm, atualizadoEm }
diarioOficial/{id}   → { numero, data, titulo, descricao, conteudo, publicadoEm, atualizadoEm }
mensagens/{id}       → { nome, email, assunto, mensagem, enviadoEm, lida }
```

## Implantação (Vercel)

1. Acesse https://vercel.com/new
2. Importe o repositório `altaviaa` (GitHub)
3. A Vercel detecta o Next.js automaticamente — nenhuma configuração extra é necessária
4. (Opcional) Defina `NEXT_PUBLIC_ADMIN_PASSWORD` nas variáveis de ambiente

## Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx              # Página inicial (estilo gov.br)
│   ├── layout.tsx            # Layout raiz (cabeçalho, rodapé, metadados)
│   ├── noticias/             # Lista + detalhe de notícias
│   ├── diario-oficial/       # Lista + documento oficial
│   ├── governo/              # Poderes, ministérios e símbolos
│   ├── servicos/             # Catálogo de serviços + detalhe
│   ├── contato/              # Ouvidoria (formulário)
│   └── admin/                # Painel administrativo
├── components/site/         # Cabeçalho, rodapé e cartões do portal
├── hooks/                   # Hooks de dados (Firebase com fallback)
└── lib/                     # Firebase, tipos, catálogo institucional
public/images/               # Bandeira e Brasão (SVG oficiais)
```

## Créditos

Bandeira e Brasão da República de Altávia — arquivos oficiais fornecidos pelo
Governo (`public/images/bandeira.svg` e `public/images/brasao.svg`).
