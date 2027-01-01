# Robux Barato — consulta de perfil Roblox

Projeto preparado para Vercel:
- `index.html`: página da loja (consulta o endpoint `/api/roblox-user`)
- `api/roblox-user.js`: função serverless que consulta os endpoints públicos do Roblox
- `vercel.json`: configuração simples de hospedagem

## Publicar
1. Crie um repositório no GitHub e envie os arquivos desta pasta.
2. Importe o repositório na Vercel.
3. A Vercel detecta a função em `api/roblox-user.js` automaticamente.
4. Publique e teste no domínio HTTPS fornecido pela Vercel.

Não é necessária chave de API Roblox, senha, cookie ou token de usuário.
A consulta é pública. O HTML e a função precisam estar no mesmo projeto/domínio.
O endpoint inclui validação básica e cache curto; para uma loja pública, adicione rate limiting/monitoramento antes de escalar.

Nota: esta etapa implementa apenas a consulta pública de perfil. Não processa pagamento nem envia pedidos por e-mail.
