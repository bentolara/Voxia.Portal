# Voxia.Portal

Frontend do projeto Voxia com Next.js (App Router) para:

- Chat com agente (`POST /api/v1/agents/interactions`)
- Dashboard overview (`GET /api/v1/dashboard/overview`)
- Handoff (`POST /api/v1/handoff/request`)
- Templates WhatsApp (`POST /api/v1/whatsapp/templates`)

## Slices implementadas

1. Fundacao Frontend (Next.js + TS strict + lint + build)
2. Contexto de sessao e integracao base (Axios + headers obrigatorios)
3. Chat MVP
4. Dashboard Overview
5. Handoff para humano
6. Templates WhatsApp com validacao
7. Hardening de erros e observabilidade de cliente
8. Autenticacao evolutiva com RBAC (`admin`, `operador`, `viewer`)

## Arquitetura

```text
src/
  app/
    (protected)/
      chat/
      dashboard/
      handoff/
      templates/
    login/
    providers.tsx
  features/
    chat/
    dashboard/
    handoff/
    templates/
  shared/
    api/
    auth/
    observability/
    session/
    types/
    ui/
    utils/
```

## Variaveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

## Execucao

```bash
npm install
npm run dev
```

## Qualidade

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## E2E smoke

```bash
npm run test:e2e
```
