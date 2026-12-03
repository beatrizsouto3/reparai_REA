// Servidor local bem simples (sem dependências) para rodar o jogo.
// Uso: npm start  ->  abra http://localhost:5173
//
// Por que precisa de servidor? O jogo usa módulos JavaScript (import/export),
// e o navegador não carrega módulos abrindo o arquivo direto (file://).

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORTA = Number(process.env.PORT) || 5173;

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

const servidor = createServer(async (req, res) => {
  const caminhoUrl = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const relativo = caminhoUrl === '/' ? 'index.html' : caminhoUrl;
  const arquivo = normalize(join(RAIZ, relativo));

  // Não deixa sair da pasta do projeto.
  if (!arquivo.startsWith(RAIZ + sep)) {
    res.writeHead(403).end('Proibido');
    return;
  }
  try {
    const conteudo = await readFile(arquivo);
    res.writeHead(200, {
      'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(conteudo);
  } catch {
    res.writeHead(404).end('Não encontrado');
  }
});

servidor.listen(PORTA, () => {
  console.log(`Reparaí rodando em http://localhost:${PORTA}`);
});
