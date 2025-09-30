# CellXpert Proxy - Solução IP Fixo

Este proxy resolve o problema de IP dinâmico das Supabase Edge Functions para APIs que requerem IP whitelisting.

## Como deployar:

### Opção 1: Railway (Recomendado)
1. Vai a [railway.app](https://railway.app)
2. Cria conta gratuita
3. Clica "Deploy from GitHub repo"
4. Faz upload desta pasta
5. Railway vai dar-te um URL fixo (ex: `https://seu-proxy.railway.app`)
6. O IP será fixo e podes whitelist ele na CellXpert

### Opção 2: Replit
1. Vai a [replit.com](https://replit.com)
2. Cria novo projeto Node.js
3. Copia os ficheiros para lá
4. Clica "Run"
5. Replit dará URL fixo

### Opção 3: Render
1. Vai a [render.com](https://render.com)
2. Conecta o GitHub
3. Deploy como Web Service
4. Gratuito com IP fixo

## Depois do deploy:

1. **Anota o URL do proxy** (ex: `https://seu-proxy.railway.app`)
2. **Descobre o IP fixo**:
   - Vai a `https://seu-proxy.railway.app/ip`
   - Ou usa: `nslookup seu-proxy.railway.app`
3. **Whitelist esse IP na CellXpert**
4. **Atualiza a Edge Function** para usar o proxy

## Teste:
- Health: `GET https://seu-proxy.railway.app/health`
- IP Info: `GET https://seu-proxy.railway.app/ip`
- Proxy: `GET https://seu-proxy.railway.app/api/cellxpert` (com headers)