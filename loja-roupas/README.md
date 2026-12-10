# Site Loja de Roupas — Catálogo + WhatsApp + Retirada na loja

Site estático (HTML, CSS e JavaScript puros), sem instalação e sem servidor.

## Como abrir no VS Code
1. `Arquivo > Abrir Pasta…` e escolha a pasta `loja-roupas`.
2. Instale a extensão **Live Server** (Ritwick Dey). O VS Code vai sugerir isso sozinho.
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

## O que editar primeiro (arquivo `js/dados.js`)
- `CONFIG.whatsapp`: já está com o número da Influence. Troque só se mudar.
- `CONFIG.nomeLoja`, `endereco`, horários e `mapaEmbed`.
- `CATEGORIAS` e `OCASIOES`: opções dos filtros.
- `PRODUTOS`: nome (com a cor escrita, ex.: "Camiseta Preta"), preço, tamanhos (opcionais), status e fotos.
- `VIDEOS` (reels da loja) e `FAQ`.

## Fotos e vídeos
- Fotos em `assets/produtos/` e vídeos 9:16 em `assets/videos/`.
- Cite o caminho no `dados.js`, ex.: `fotos: ["assets/produtos/camiseta-1.jpg"]`.
- Sem foto ou vídeo, o site mostra um espaço reservado.

## Requisitos do documento
RF01 vitrine · RF02 filtros · RF03 carrinho (tamanho opcional) · RF04 link wa.me com o pedido completo
RF05 resumo antes do envio · RF07 reels · RF08 "Complete o visual" · RF09 retirada local
RNF03 clareza · RNF04 dados em um só arquivo · RNF05 sem cadastro nem dados bancários

## Colocar no ar (grátis)
Suba a pasta no Netlify, Vercel ou GitHub Pages. Não precisa de build.
