# rebu-api

Backend Node/Express (Clean Architecture) adaptado para a **Vercel** (serverless). O Express é exportado de `api/index.ts` e o `vercel.json` reescreve todas as rotas para `/api`.

## Local
```bash
npm install
npm run dev   # vercel dev
```

## Deploy
Push para o GitHub e importe na Vercel (ou `vercel --prod`).
