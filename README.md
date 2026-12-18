# Nossa História em Vinho — Gabriel & Renatta

Uma experiência romântica em HTML, CSS e JavaScript puro, preparada para abrir localmente ou publicar no GitHub Pages. O projeto preserva a estrutura original e acrescenta o mural Polaroid 3D, raspadinha, envelope, cápsulas "Abra quando...", quiz de seis perguntas, vales com estado salvo no navegador, modo comemorativo e Easter egg.

## Abrir a prévia

- Abra `index.html` em um navegador moderno; ou
- Abra `previa.html` para uma versão independente em um único arquivo (as fotografias, estilos e scripts estão incorporados nela).

A senha inicial é **1706**. Para desativar a senha, abra `js/config.js` e defina `senhaEntrada: null`.

## Player de vinil e playlist oficial

O player flutuante já vem configurado com as seis faixas oficiais de Gabriel & Renatta. Ele permite avançar, voltar, tocar, pausar, escolher uma faixa diretamente na seção de músicas e acompanhar o progresso. Cada cartão de música também oferece uma prévia local de 20 segundos. Os nomes e artistas ficam em `js/config.js`.

Para habilitar a reprodução local, coloque os arquivos MP3 correspondentes em `assets/audio/` com estes nomes exatos:

1. `01-linha-do-equador.mp3` — Linha do Equador, Djavan.
2. `02-samba-de-verao.mp3` — Samba de Verão, Lisa Ono.
3. `03-garota-de-ipanema.mp3` — Garota de Ipanema, Tom Jobim.
4. `04-she.mp3` — She, Tyler, The Creator.
5. `05-ma-meilleure-ennemie.mp3` — Ma Meilleure Ennemie, Arcane.
6. `06-color-your-night.mp3` — Color Your Night, Lotus Juice.

Os MP3 não foram incluídos no pacote porque são gravações protegidas por direitos autorais. O ZIP contém os caminhos, metadados, capas e links oficiais, mas não cópias das músicas. Enquanto um MP3 estiver ausente, o player informa o nome do arquivo esperado. A seção “Músicas que me lembram você” oferece **Prévia local 20s** (os primeiros 20 segundos do MP3 instalado) e um link para abrir a faixa no Apple Music, onde a prévia oficial aparece quando disponível na região. Também há links de busca no Spotify e no YouTube.

**Como obter os MP3 no Brasil:**

1. **iTunes Store:** no Windows, abra o app Apple Music ou iTunes, habilite a iTunes Store nas configurações (no Apple Music para Windows: Ajustes → Geral → Mostrar → iTunes Store), pesquise a faixa e confira se existe botão de compra. A documentação da Apple informa que as músicas da iTunes Store são AAC de 256 kbps sem DRM; a disponibilidade de loja e catálogo varia por região e por faixa. Após comprar, baixe o arquivo para o PC. Veja o [passo a passo oficial da Apple](https://support.apple.com/pt-br/118286).
2. **Bandcamp:** use somente quando o artista/gravadora tiver disponibilizado oficialmente a gravação. Depois da compra, escolha MP3 ou MP3 320 no menu ao lado do download; Bandcamp também disponibiliza formatos como FLAC, AAC, WAV e outros. Veja [formatos oficiais de download](https://get.bandcamp.help/en/articles/15263234-in-which-formats-can-i-download-my-purchases).
3. Se o arquivo comprado vier em AAC/M4A, WAV ou FLAC **sem DRM**, converta-o para MP3 com Audacity ou VLC. Não remova DRM ou proteções.
4. Renomeie os seis arquivos exatamente como na lista acima e copie-os para `assets/audio/`.

Uma assinatura do Spotify ou Apple Music e seus downloads offline não geram um MP3 independente para copiar ao site. Não use conversores ou sites de extração do YouTube/Spotify. O serviço de downloads da Qobuz está indisponível na América Latina, apesar de o streaming estar disponível no Brasil; por isso, não o recomendo como opção de compra local.

## Personalizar

As datas, senha, nomes, frases, linha do tempo, 13 legendas do mural, quiz, vales, mensagens e músicas ficam centralizados em `js/config.js`.

As datas configuradas no projeto são `2026-06-10` (primeiro beijo) e `2026-06-17` (início do namoro), seguindo o projeto recebido. Confira os anos antes de publicar, caso sejam diferentes.

Os vales resgatados são guardados no `localStorage` do navegador. Para limpar os resgates, remova a chave `nossaHistoria:vales:v1` nas ferramentas do navegador.

## Estrutura

- `index.html`: página completa e semântica.
- `previa.html`: prévia autônoma, com fotos, CSS e JavaScript embutidos.
- `css/`: estilos originais e camada visual nova em `story.css`.
- `js/`: cronômetros, carrosséis, interações, dados e módulos interativos.
- `assets/fotos/`: 13 fotografias originais preservadas.
- `assets/audio/`: pasta para os seis MP3 da playlist oficial e das prévias locais de 20 segundos (nomes no `assets/audio/LEIA.txt`).

## Capas dos álbuns e prévias oficiais

A seção musical mostra a capa associada ao álbum de cada gravação, o nome do álbum e o artista. As capas são carregadas por HTTPS das páginas de origem e possuem fallback visual se algum servidor deixar de fornecê-las; por isso, a conexão com a internet é necessária para vê-las. Clique na capa para abrir a origem/identificação do álbum ou em **Apple Music** para abrir a página oficial da faixa.

- Linha do Equador — *Coisa de Acender* (Djavan): [origem da capa](https://www.last.fm/music/Djavan/_/Linha+do+Equador) · [Apple Music](https://music.apple.com/br/song/1516014222)
- Samba de Verão — *Bossa Carioca* (Lisa Ono): [discografia oficial de Lisa Ono](https://onolisa.com/en/discography/bossa-carioca.html) · [Apple Music](https://music.apple.com/br/song/977470666)
- Garota de Ipanema — *The Composer of Desafinado, Plays* (Tom Jobim): [álbum](https://music.apple.com/us/album/the-composer-of-desafinado-plays/1469577252) · [Apple Music](https://music.apple.com/br/song/1444106995)
- She — *Goblin* (Tyler, The Creator feat. Frank Ocean): [origem da capa](https://hmv.com/store/music/vinyl/goblin) · [Apple Music](https://music.apple.com/br/song/431231134)
- Ma Meilleure Ennemie — *Arcane: League of Legends — Season 2* (Stromae & Pomme): [origem da capa](https://www.pop-music.ca/various-arcane-league-of-legends-season-2-vinyl.html) · [Apple Music](https://music.apple.com/br/song/1803662805)
- Color Your Night — *Persona 3 Reload (Original Soundtrack)* (Lotus Juice): [origem da capa](https://megatenwiki.com/wiki/Persona_3_Reload_Original_Soundtrack) · [Apple Music](https://music.apple.com/br/song/1733407782)

As imagens de capa continuam hospedadas nas suas fontes externas e permanecem sujeitas aos direitos dos respectivos titulares. Os créditos/origens estão ligados junto a cada imagem.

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
