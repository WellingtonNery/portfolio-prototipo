# REGISTRO_LLM: portfolio-prototipo (WN-DECK)

Data: 2026-12-09

## O que foi feito
- Pedido: "me manda a pasta dos códigos do portfólio". Destino pedido: C:\Projetos\portfolio-prototipo
- Origem: protótipo aprovado em nov/2026, artifact "Wellington Nery · WN-DECK" (um único index.html de 1042 linhas).
- Separei o arquivo único nos três arquivos que ele já criou no portfólio dele, sem mudar nenhuma regra de estilo nem lógica:
  - index.html: estrutura (head com fontes do Google Fonts, link para index.css, body, script index.js no fim)
  - index.css: todo o conteúdo do bloco <style> (tokens, camadas VHS, boot, barra, seções, responsivo, modos secretos)
  - index.js: todo o conteúdo do bloco <script> (textos PT/EN, projetos, estante, terminal, ondas, player)
- Única diferença em relação ao protótipo: <style> virou <link rel="stylesheet" href="index.css"> e <script> virou <script src="index.js">.
- Verificação: node --check index.js sem erros.

## Pontos para ele reescrever (ele disse que reescreve do jeito dele)
- Os textos "p" da estante (SHELF) são rascunhos, como já marcado no código.
- O ano/estatísticas ("~2 anos codando", "2º período") ficam em T.pt.f1/f2 e T.en.f1/f2.

## Atualização 23h56 (2026-12-09)
- Pedido: trocar a ordem das seções "alma" e "fita" (a fita, que são os projetos, passa a ser a 02).
- Nova ordem: 01 intro, 02 fita, 03 alma, 04 lado B, 05 contato.
- Alterações em index.html: blocos das duas seções trocados de lugar, numeração (.sec-head .no e comentários) ajustada, e itens do menu do topo reordenados e renumerados. CSS e JS não mudaram (nada depende da ordem).
