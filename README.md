# Rocha Tech

Portfólio profissional + plataforma comercial (site público + painel administrativo), construído com React, Vite, TypeScript, Tailwind CSS, Firebase (Auth + Firestore) e Cloudinary.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. O painel administrativo fica em `/admin`.

Para gerar a versão de produção (o que o Netlify faz automaticamente no deploy):

```bash
npm run build
```

## Configuração necessária (faça isso antes de usar em produção)

O código já está pronto — falta só configurar as contas Firebase e Cloudinary. Sem isso, o site público continua funcionando (mostra conteúdo de exemplo), mas o painel admin e o envio de pedidos não vão funcionar.

### 1. Variáveis de ambiente

Copie `.env.example` para `.env` (o `.env` com as chaves do Firebase já foi criado para você nesta pasta — só falta completar as do Cloudinary).

### 2. Firebase Authentication

1. Acesse o [Firebase Console](https://console.firebase.google.com/) → projeto `rocha-tech-a3f31`.
2. Vá em **Authentication** → **Sign-in method** → habilite **E-mail/senha**.
3. Em **Users**, clique em **Add user** e crie seu login de administrador (o único usuário que vai acessar `/admin`).
4. Copie o **UID** desse usuário (aparece na lista de usuários).

### 3. Firestore Database

1. Vá em **Firestore Database** → **Create database** → escolha **modo produção**.
2. Abra o arquivo [`firestore.rules`](firestore.rules) deste projeto, substitua `ADMIN_UID_AQUI` pelo UID que você copiou no passo anterior.
3. Cole o conteúdo atualizado em **Firestore Database → Regras** no console e publique.
4. Se o console avisar que falta um índice ao usar o site/painel, clique no link do próprio aviso para criá-lo automaticamente (o arquivo [`firestore.indexes.json`](firestore.indexes.json) já documenta os índices esperados).

### 4. Cloudinary (upload de imagens e vídeos)

1. Crie uma conta gratuita em [cloudinary.com](https://cloudinary.com/).
2. Vá em **Settings → Upload → Upload presets → Add upload preset**.
3. Configure: **Signing Mode = Unsigned**, defina um nome para o preset, pasta padrão (opcional) e formatos permitidos.
4. No `.env`, preencha `VITE_CLOUDINARY_CLOUD_NAME` (aparece no topo do seu Dashboard Cloudinary) e `VITE_CLOUDINARY_UPLOAD_PRESET` (o nome que você deu ao preset).

### 5. Deploy no Netlify

1. Suba esta pasta para um repositório no GitHub.
2. No Netlify, conecte o repositório. Build command: `npm run build`. Publish directory: `dist` (o `netlify.toml` já configura isso e o redirect de SPA automaticamente).
3. Em **Site settings → Environment variables**, adicione as mesmas variáveis do seu `.env` (Firebase e Cloudinary).

## Estrutura do projeto

- `src/public-site/` — site público (home, páginas de serviço, formulário de solicitação).
- `src/admin/` — painel administrativo (`/admin`), protegido por login.
- `src/firebase/` — configuração e helpers do Firebase (Auth + Firestore).
- `src/lib/cloudinary.ts` — upload de mídia.
- `src/lib/mockData.ts` — conteúdo de exemplo usado como fallback enquanto o Firestore não tem dados publicados (ou enquanto as regras não foram configuradas).
- `legacy/rocha-tech-v1.html` — versão beta original, mantida como referência histórica.

## Usando o painel administrativo

Depois de configurar Firebase Auth (passo 2 acima), acesse `/admin`, faça login com o e-mail/senha que você criou, e gerencie:

- **Serviços** — os 4 serviços oferecidos (edite textos, imagens, características, aplicações).
- **Portfólio** — projetos entregues (adicione novos conforme for finalizando trabalhos).
- **Depoimentos** — avaliações de clientes.
- **Pedidos** — solicitações recebidas pelo formulário do site, com fluxo de status (Novo → Em análise → Em negociação → Aprovado → Em produção → Concluído/Cancelado).
- **Conteúdo do site** — textos gerais (hero, sobre, contato, rodapé) sem precisar mexer em código.

Tudo que você editar no painel reflete automaticamente no site público, em tempo real.
