# Nossa História em Vinho — Gabriel & Renatta

Uma experiência romântica em HTML, CSS e JavaScript puro, preparada para abrir localmente ou publicar no GitHub Pages. O projeto preserva a estrutura original e acrescenta o mural Polaroid 3D, raspadinha, envelope, cápsulas "Abra quando...", quiz de seis perguntas, vales com estado salvo no navegador, modo comemorativo e Easter egg.

## Abrir o site

Abra `index.html` em um navegador moderno. Para uma experiência mais próxima da publicação no GitHub Pages, sirva a pasta com um servidor local (por exemplo, `python -m http.server 8000`) e acesse `http://localhost:8000`.

A senha inicial é **1706**. Para desativar a senha, abra `js/config.js` e defina `senhaEntrada: null`.

## Player de vinil e playlist

O player flutuante acompanha os seis arquivos MP3 nesta entrega. Ele permite avançar, voltar, tocar, pausar, selecionar qualquer faixa diretamente na seção musical e acompanhar o progresso. Cada cartão também oferece uma prévia local de 20 segundos. Os nomes e créditos apresentados ficam em `js/config.js`.

Os seis MP3 estão em `assets/audio/` com os nomes exigidos pelo código. Não é necessário baixar nem renomear nada para testar o player.

**Nota sobre os arquivos 05 e 06:** todos os MP3 passaram pela decodificação técnica integral sem erros. Porém, os metadados ID3 dos arquivos indicam “Nothinglord” em `05-ma-meilleure-ennemie.mp3` e “hikaru” em `06-color-your-night.mp3`; o último também traz o título grafado como “Colour Your Night”. Esses metadados diferem dos créditos oficiais das faixas e podem indicar covers ou versões alternativas. O site mostra os créditos da gravação original configurados em `js/config.js`, mas não é possível confirmar apenas pela extensão e pelo nome que os dois arquivos sejam as gravações oficiais. Ouça e confirme antes de publicar.

Uma assinatura do Spotify ou Apple Music e os downloads offline desses aplicativos não geram MP3 independente para copiar ao site. Para substituir uma faixa, use um arquivo que você tenha direito de usar e preserve exatamente o nome de arquivo esperado. Consulte `assets/audio/LEIA.txt`.

## Personalizar

As datas, senha, nomes, frases, linha do tempo, 13 legendas do mural, quiz, vales, mensagens e músicas ficam centralizados em `js/config.js`.

As datas configuradas no projeto são `2026-06-10` (primeiro beijo) e `2026-06-17` (início do namoro), seguindo o projeto recebido. Confira os anos antes de publicar, caso sejam diferentes.

Os vales resgatados são guardados no `localStorage` do navegador. Para limpar os resgates, remova a chave `nossaHistoria:vales:v1` nas ferramentas do navegador.

## Estrutura

- `index.html`: página completa e semântica.
- `css/`: estilos originais e camada visual nova em `story.css`.
- `js/`: cronômetros, carrosséis, interações, dados e módulos interativos.
- `assets/fotos/`: 13 fotografias originais preservadas.
- `assets/audio/`: contém os seis MP3 usados pelo player (nomes e observações em `assets/audio/LEIA.txt`).
- `assets/capas/`: contém uma arte local de contingência para a capa de Color Your Night, usada quando a imagem remota não carrega.

## Capas dos álbuns e prévias oficiais

A seção musical mostra a capa associada ao álbum de cada gravação, o nome do álbum e o artista. As capas são carregadas por HTTPS das páginas de origem e possuem fallback visual se algum servidor deixar de fornecê-las; por isso, a conexão com a internet é necessária para vê-las. Clique na capa para abrir a origem/identificação do álbum ou em **Apple Music** para abrir a página oficial da faixa.

- Linha do Equador — *Coisa de Acender* (Djavan): [origem da capa](https://www.last.fm/music/Djavan/_/Linha+do+Equador) · [Apple Music](https://music.apple.com/br/song/1516014222)
- Samba de Verão — *Bossa Carioca* (Lisa Ono): [discografia oficial de Lisa Ono](https://onolisa.com/en/discography/bossa-carioca.html) · [Apple Music](https://music.apple.com/br/song/977470666)
- Garota de Ipanema — *The Composer of Desafinado, Plays* (Tom Jobim): [álbum](https://music.apple.com/us/album/the-composer-of-desafinado-plays/1469577252) · [Apple Music](https://music.apple.com/br/song/1444106995)
- She — *Goblin* (Tyler, The Creator feat. Frank Ocean): [origem da capa](https://hmv.com/store/music/vinyl/goblin) · [Apple Music](https://music.apple.com/br/song/431231134)
- Ma Meilleure Ennemie — *Arcane: League of Legends — Season 2* (Stromae & Pomme): [origem da capa](https://www.pop-music.ca/various-arcane-league-of-legends-season-2-vinyl.html) · [Apple Music](https://music.apple.com/br/song/1803662805)
- Color Your Night — *Persona 3 Reload (Original Soundtrack)* (Lotus Juice & Azumi Takahashi): [capa do álbum no CDJapan](https://www.cdjapan.co.jp/product/NEODAI-193590) · [créditos do álbum no site oficial da ATLUS](https://www.atlus.co.jp/gamemusic/discography/agm-001/) · [Apple Music](https://music.apple.com/br/song/1733407782)

As capas continuam carregadas por HTTPS das fontes indicadas junto a cada faixa. Para Color Your Night, a imagem direta do álbum Persona 3 Reload Original Soundtrack tem uma arte local de contingência em `assets/capas/`, evitando a área vazia caso o host remoto falhe. A arte local é alternativa, não reprodução da capa oficial. Os créditos/origens estão ligados junto a cada imagem.

## Publicar no GitHub Pages

1. Envie o conteúdo desta pasta para a raiz do repositório.
2. Em **Settings → Pages → Build and deployment**, selecione a branch `main` e a pasta `/ (root)`.
3. Aguarde a publicação e teste o endereço em celular e computador.

> Atenção: o site publicado é público. Qualquer pessoa com o link poderá ver as fotografias e ler as mensagens. A senha de abertura é uma interação afetiva, não uma proteção de segurança dos arquivos.

## Compatibilidade e acessibilidade

- Sem frameworks ou bibliotecas JavaScript externas.
- Layout responsivo, incluindo telas estreitas a partir de 360 px.
- Carrosséis com navegação por toque e teclado.
- Controles e modais com rótulos acessíveis.
- Respeito à preferência `prefers-reduced-motion`.
- Fontes de sistema são usadas; não há requisições externas para carregar fontes ou scripts.
