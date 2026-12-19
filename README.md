# Chácara do Correia — MLP Studio (v4)

Site estático (HTML, CSS e JavaScript puro), publicado pelo GitHub Pages a partir da branch `main`, pasta raiz.
Para editar, abra a pasta no VS Code e use a extensão Live Server, ou abra o `index.html` no navegador.

## Como o site está organizado
1. **Topo**: nome, apresentação, 4 destaques e os botões "Consultar disponibilidade" (WhatsApp) e "Ligar agora".
2. **O que você quer saber?**: guia com os 5 assuntos do site. Cada cartão diz o que abre ("Clique aqui para...").
3. **Parte 1 de 5 · O que tem na chácara**: casa, rancho, área de lazer e campinho com fotos e listas. O botão "Clique aqui para ler a descrição completa do espaço" abre o texto longo.
4. **Parte 2 de 5 · Fotos**: 5 fotos à vista e o botão "Clique aqui para ver mais 11 fotos". Toque em qualquer foto para ampliar (zoom de 100% a 300%).
5. **Parte 3 de 5 · Vídeos**: os 3 vídeos originais, com capa.
6. **Parte 4 de 5 · Como chegar**: endereço, botão do Google Maps e mapa.
7. **Parte 5 de 5 · Datas e valores**: contato e perguntas frequentes, todas visíveis.
8. **Contato** e **rodapé**.

Toda parte termina com "Próximo assunto" e "Voltar ao guia de assuntos". No celular há uma barra fixa embaixo com WhatsApp, Ligar, Assuntos e Topo.

## Alterações comuns
- **Textos, telefone e endereço**: em `index.html`. O WhatsApp aparece em vários links `https://wa.me/5512988359688?...`. Troque todos.
- **Fotos**: coloque o arquivo em `imagens/` e troque o caminho no `index.html` (atributos `src`, `data-lightbox` e `data-open-photo`).
- **Cores e fontes**: variáveis no início de `css/style.css` (`--marca`, `--ciano`, `--terracota`, `--verde`...). As fontes são Fraunces (títulos) e Figtree (textos), do Google Fonts.

## Observações
- O mapa usa uma busca pelo endereço informado. Confira o marcador com o proprietário.
- Não há preços, reservas online nem avaliações no site. Tudo é combinado pelo WhatsApp.
- Os originais das fotos e vídeos foram mantidos. `campinho-espaco-verde.webp` e `capa-video-*.jpg` são versões leves feitas para o site.

## Logo (aquarela)

Arquivos em `assets/`:

- `logo-aquarela.png` / `logo-aquarela.webp`: logo completa (desenho + nome), fundo transparente. Usada na seção de contato.
- `logo-aquarela-horizontal.png`: versão deitada, para cabeçalhos, cartões e redes sociais.
- `logo-aquarela-icone.png` / `logo-icone.webp`: só o desenho. Usado no topo e no rodapé do site.
- `favicon-aquarela.png` e `apple-touch-icon.png`: ícone da aba do navegador e do celular.
- `og-chacara.jpg`: imagem que aparece quando o link do site é compartilhado (WhatsApp, Facebook).

A logo antiga (`logo-display.webp`, `image(20261129-215106).png`) foi mantida na pasta.
