// Módulos interativos descritos no Plano de Evolução.
(() => {
  const $ = id => document.getElementById(id);
  const safeDialog = (dialog, open = true) => {
    if (!dialog) return;
    if (open && typeof dialog.showModal === "function") dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  };

  // Entrada com senha opcional. O clique também é o gesto que autoriza áudio nos navegadores.
  function iniciarEntrada() {
    const entrada = $("entrada"), input = $("senha-entrada"), abrir = $("abrir-historia"), erro = $("entrada-erro");
    if (!entrada || !abrir) return;
    if (!CONFIG.senhaEntrada) {
      input.hidden = true;
      input.previousElementSibling.hidden = true;
      $("senha-ajuda").hidden = true;
    }
    const desbloquear = () => {
      const senhaCorreta = !CONFIG.senhaEntrada || input.value.trim() === String(CONFIG.senhaEntrada);
      if (!senhaCorreta) {
        erro.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      erro.hidden = true;
      input.removeAttribute("aria-invalid");
      entrada.classList.add("fechada");
      document.body.classList.remove("bloqueado");
      window.setTimeout(() => entrada.setAttribute("aria-hidden", "true"), 950);
      tentarTocarAmbiente();
    };
    abrir.addEventListener("click", desbloquear);
    input.addEventListener("keydown", e => { if (e.key === "Enter") desbloquear(); });
    if (CONFIG.senhaEntrada) input.focus({ preventScroll: true });
    else input.hidden = true;
  }

  // Player de vinil com a playlist oficial de seis faixas.
  const audio = $("audio-ambiente");
  const playerButton = $("player-vinil"), painel = $("painel-player"), playButton = $("player-play");
  const status = $("player-status"), progresso = $("player-progresso");
  const tituloPlayer = $("player-titulo"), artistaPlayer = $("player-artista"), contadorPlayer = $("player-contador");
  const albumPlayer = $("player-album"), capaPlayer = $("player-capa"), capaFallback = $("player-capa-fallback");
  const playlist = Array.isArray(CONFIG.playlist) ? CONFIG.playlist : [];
  let faixaAtual = 0;
  let audioDisponivel = false;
  let reproduzirAoCarregar = false;
  let duracaoPrevia = 0;

  function atualizarEstadoDoVinil(tocando) {
    playerButton?.classList.toggle("tocando", Boolean(tocando));
    playerButton?.setAttribute("aria-pressed", String(Boolean(tocando)));
  }

  function mostrarFaixaAtual() {
    const faixa = playlist[faixaAtual];
    if (!faixa) return;
    if (tituloPlayer) tituloPlayer.textContent = faixa.titulo;
    if (artistaPlayer) artistaPlayer.textContent = faixa.artista;
    if (contadorPlayer) contadorPlayer.textContent = `Faixa ${faixaAtual + 1} de ${playlist.length}`;
    if (albumPlayer) albumPlayer.textContent = faixa.album || "Single";
    if (capaPlayer) {
      // Configure os eventos antes de trocar o src para não perder respostas de cache.
      capaPlayer.hidden = false;
      if (capaFallback) capaFallback.hidden = false;
      capaPlayer.alt = `Capa do álbum ${faixa.album || faixa.titulo}`;
      capaPlayer.dataset.fallbackTentado = "false";
      capaPlayer.onload = () => {
        capaPlayer.hidden = false;
        if (capaFallback) capaFallback.hidden = true;
      };
      capaPlayer.onerror = () => {
        const alternativa = faixa.capaFallback;
        if (alternativa && capaPlayer.dataset.fallbackTentado !== "true") {
          capaPlayer.dataset.fallbackTentado = "true";
          capaPlayer.src = alternativa;
          return;
        }
        capaPlayer.hidden = true;
        if (capaFallback) capaFallback.hidden = false;
      };
      // Os listeners são instalados antes da troca do endereço; a resposta de load/error
      // decide entre a capa remota e a arte local de contingência sem falso positivo de cache.
      capaPlayer.src = faixa.capa || faixa.capaFallback || "";
    }
    document.querySelectorAll(".faixa").forEach((item, index) => {
      item.classList.toggle("selecionada", index === faixaAtual);
    });
  }

  function atualizarProgresso() {
    if (!audio || !progresso) return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progresso.value = String((audio.currentTime / audio.duration) * 100);
      progresso.disabled = !audioDisponivel;
    } else {
      progresso.value = "0";
      progresso.disabled = true;
    }
  }

  async function tocarFaixaAtual() {
    if (!audio || !audioDisponivel) return;
    try {
      await audio.play();
    } catch {
      if (status) status.textContent = "O navegador não conseguiu iniciar a faixa. Toque novamente para tentar.";
    }
  }

  function carregarFaixa(indice, tocarDepois = false, segundosDePrevia = 0) {
    if (!audio || playlist.length === 0) {
      if (status) status.textContent = "A playlist ainda não foi configurada em js/config.js.";
      if (playButton) playButton.disabled = true;
      return;
    }

    faixaAtual = ((indice % playlist.length) + playlist.length) % playlist.length;
    const faixa = playlist[faixaAtual];
    reproduzirAoCarregar = Boolean(tocarDepois);
    duracaoPrevia = Math.max(0, Number(segundosDePrevia) || 0);
    audioDisponivel = false;
    audio.pause();
    atualizarEstadoDoVinil(false);
    if (playButton) {
      playButton.disabled = true;
      playButton.textContent = "Carregando";
    }
    if (progresso) {
      progresso.value = "0";
      progresso.disabled = true;
    }
    mostrarFaixaAtual();
    if (status) status.textContent = `Arquivo esperado: ${faixa.arquivo}`;

    audio.src = faixa.arquivo;
    audio.load();
  }

  function avancarFaixa(tocarDepois = false) {
    carregarFaixa(faixaAtual + 1, tocarDepois);
  }

  function voltarFaixa(tocarDepois = false) {
    carregarFaixa(faixaAtual - 1, tocarDepois);
  }

  function atualizarStatusDaPrevia(texto) {
    const linha = document.querySelector(`.faixa[data-index="${faixaAtual}"] .previa-status`);
    if (linha && texto) linha.textContent = texto;
  }

  function configurarAudio() {
    if (!audio) return;
    audio.addEventListener("canplay", () => {
      audioDisponivel = true;
      if (playButton) {
        playButton.disabled = false;
        playButton.textContent = "▶ Tocar";
      }
      if (status) status.textContent = duracaoPrevia ? `Prévia de ${duracaoPrevia} segundos pronta.` : "Faixa pronta para tocar.";
      atualizarStatusDaPrevia(duracaoPrevia ? `Prévia de ${duracaoPrevia}s: tocando...` : "");
      atualizarProgresso();
      if (reproduzirAoCarregar) {
        reproduzirAoCarregar = false;
        tocarFaixaAtual();
      }
    });
    audio.addEventListener("error", () => {
      audioDisponivel = false;
      reproduzirAoCarregar = false;
      const faixa = playlist[faixaAtual];
      if (status) status.textContent = faixa
        ? `MP3 não encontrado ou inválido. Adicione: ${faixa.arquivo}`
        : "Não foi possível carregar esta faixa.";
      atualizarStatusDaPrevia(faixa ? `Prévia indisponível: adicione ${faixa.arquivo}` : "Prévia indisponível.");
      if (playButton) {
        playButton.disabled = true;
        playButton.textContent = "Sem MP3";
      }
      if (progresso) progresso.disabled = true;
      atualizarEstadoDoVinil(false);
    });
    audio.addEventListener("timeupdate", () => {
      atualizarProgresso();
      if (duracaoPrevia > 0 && audio.currentTime >= duracaoPrevia) {
        duracaoPrevia = 0;
        audio.pause();
        audio.currentTime = 0;
        atualizarStatusDaPrevia("Prévia concluída. Toque novamente para ouvir outro trecho.");
        if (status) status.textContent = "Prévia de 20 segundos concluída.";
      }
    });
    audio.addEventListener("loadedmetadata", atualizarProgresso);
    audio.addEventListener("play", () => {
      atualizarEstadoDoVinil(true);
      if (playButton) playButton.textContent = "❚❚ Pausar";
      if (status) status.textContent = "Tocando agora.";
    });
    audio.addEventListener("pause", () => {
      atualizarEstadoDoVinil(false);
      if (playButton && audioDisponivel) playButton.textContent = "▶ Tocar";
      if (status && audioDisponivel) status.textContent = "Faixa pausada.";
    });
    audio.addEventListener("ended", () => { duracaoPrevia = 0; avancarFaixa(true); });
  }

  async function tentarTocarAmbiente() {
    // O clique de abertura do site é um gesto do usuário e autoriza a tentativa de reprodução.
    if (!audio || playlist.length === 0) return;
    reproduzirAoCarregar = true;
    if (audioDisponivel) {
      await tocarFaixaAtual();
      reproduzirAoCarregar = false;
      return;
    }
    try {
      await audio.play();
    } catch {
      // Se ainda estiver carregando, o evento canplay fará a tentativa; se faltar o MP3, o evento error informa o caminho.
    }
  }

  function iniciarPlayer() {
    configurarAudio();
    carregarFaixa(0, false);
    playerButton?.addEventListener("click", () => {
      painel?.classList.toggle("aberto");
      painel?.setAttribute("aria-hidden", String(!painel.classList.contains("aberto")));
    });
    $("player-fechar")?.addEventListener("click", () => {
      painel?.classList.remove("aberto");
      painel?.setAttribute("aria-hidden", "true");
    });
    playButton?.addEventListener("click", async () => {
      if (!audioDisponivel || !audio) return;
      if (audio.paused) await tocarFaixaAtual();
      else audio.pause();
    });
    $("player-anterior")?.addEventListener("click", () => voltarFaixa(!audio?.paused));
    $("player-proxima")?.addEventListener("click", () => avancarFaixa(!audio?.paused));
    progresso?.addEventListener("input", () => {
      if (audioDisponivel && Number.isFinite(audio.duration)) {
        audio.currentTime = (Number(progresso.value) / 100) * audio.duration;
      }
    });
    document.addEventListener("playlist:previa", event => {
      const indice = Number(event.detail?.index);
      if (!Number.isInteger(indice) || indice < 0 || indice >= playlist.length) return;
      carregarFaixa(indice, true, 20);
      painel?.classList.add("aberto");
      painel?.setAttribute("aria-hidden", "false");
      if (status) status.textContent = "Carregando prévia de 20 segundos...";
      atualizarStatusDaPrevia("Carregando prévia...");
    });
    document.addEventListener("playlist:selecionar", event => {
      const indice = Number(event.detail?.index);
      if (!Number.isInteger(indice) || indice < 0 || indice >= playlist.length) return;
      carregarFaixa(indice, false);
      painel?.classList.add("aberto");
      painel?.setAttribute("aria-hidden", "false");
    });
  }

  // Mural Polaroid: todos os 13 arquivos são carregados diretamente do repositório.
  function iniciarPolaroids() {
    const grid = $("polaroid-grid");
    if (!grid) return;
    grid.innerHTML = CONFIG.polaroids.map((foto, i) => `
      <article class="polaroid" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1, -2.2, 1.3, -1.2, 2, -1.7, 1.6, -.8][i]}deg">
        <span class="polaroid-fita" aria-hidden="true"></span>
        <button class="polaroid-button" type="button" aria-label="Virar fotografia: ${foto.titulo}" aria-pressed="false">
          <span class="polaroid-inner">
            <span class="polaroid-face polaroid-frente"><img src="${foto.foto}" alt="${foto.titulo}" loading="lazy"><span class="polaroid-legenda"><strong>${foto.titulo}</strong><small>${foto.data}</small></span></span>
            <span class="polaroid-face polaroid-verso"><strong>${foto.titulo}</strong><p>${foto.verso}</p><span class="polaroid-meta"><small>Data: ${foto.data}</small><small>Onde: ${foto.local || "Local não registrado"}</small></span><small>Com amor, G.</small></span>
          </span>
        </button>
      </article>`).join("");
    grid.querySelectorAll(".polaroid-button").forEach(button => button.addEventListener("click", () => {
      const article = button.closest(".polaroid");
      const virou = article.classList.toggle("virada");
      button.setAttribute("aria-pressed", String(virou));
    }));
    grid.querySelectorAll("img").forEach(comFallback);
  }

  // Raspadinha em Canvas: a mensagem fica por baixo da cobertura e é revelada ao apagar 60%.
  function iniciarRaspadinha() {
    const canvas = $("raspadinha"), wrap = canvas?.parentElement;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const mensagem = $("mensagem-raspadinha");
    const statusText = $("raspadinha-status");
    if (mensagem) mensagem.textContent = CONFIG.mensagemRaspadinha || "Meu lugar favorito no mundo ainda é qualquer lugar onde você esteja. Te amo! ♥";

    let desenhando = false;
    let revelado = false;
    let ultimoTeste = 0;
    let ultimoPonto = null;

    function atualizarStatus(texto) {
      if (statusText) statusText.textContent = texto;
    }

    function desenharCobertura() {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;

      const gradiente = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradiente.addColorStop(0, "#e7c986");
      gradiente.addColorStop(.42, "#873047");
      gradiente.addColorStop(1, "#d9ad68");
      ctx.fillStyle = gradiente;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Textura metálica discreta e instrução visível na cobertura.
      ctx.strokeStyle = "rgba(255,248,225,.26)";
      ctx.lineWidth = 1;
      for (let y = 12; y < rect.height; y += 14) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(rect.width, y); ctx.stroke();
      }
      ctx.fillStyle = "#fff8e8";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "600 18px Georgia, serif";
      ctx.fillText("RASPE AQUI  ♥", rect.width / 2, rect.height / 2);

      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      canvas.style.pointerEvents = "auto";
      revelado = false;
      desenhando = false;
      ultimoPonto = null;
      atualizarStatus("Raspe mais de 60% para revelar tudo.");
    }

    function ponto(event) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function apagar(event) {
      if (!desenhando || revelado) return;
      const atual = ponto(event);
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0,0,0,1)";
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.lineWidth = 36;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (ultimoPonto) {
        ctx.beginPath();
        ctx.moveTo(ultimoPonto.x, ultimoPonto.y);
        ctx.lineTo(atual.x, atual.y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(atual.x, atual.y, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      ultimoPonto = atual;

      const agora = performance.now();
      if (agora - ultimoTeste > 220) {
        ultimoTeste = agora;
        verificarArea();
      }
    }

    function verificarArea() {
      if (revelado || !canvas.width || !canvas.height) return;
      try {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparentes = 0;
        let amostras = 0;
        // Amostragem espacial uniforme; funciona também em telas Retina (DPR > 1).
        const passo = 8;
        for (let y = 0; y < canvas.height; y += passo) {
          for (let x = 0; x < canvas.width; x += passo) {
            const alpha = pixels[(y * canvas.width + x) * 4 + 3];
            amostras++;
            if (alpha < 40) transparentes++;
          }
        }
        const percentual = amostras ? transparentes / amostras : 0;
        if (percentual >= .60) {
          revelado = true;
          desenhando = false;
          // clearRect precisa usar coordenadas do bitmap, não as coordenadas CSS escaladas.
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.style.pointerEvents = "none";
          atualizarStatus("Surpresa revelada. Guarde esse carinho. ♥");
          soltarConfetes();
        }
      } catch (erro) {
        console.warn("Não foi possível medir a área raspada:", erro);
        atualizarStatus("Continue raspando para revelar a mensagem.");
      }
    }

    canvas.addEventListener("pointerdown", event => {
      if (revelado) return;
      desenhando = true;
      ultimoPonto = null;
      try { canvas.setPointerCapture(event.pointerId); } catch { /* captura opcional */ }
      apagar(event);
      event.preventDefault();
    });
    canvas.addEventListener("pointermove", event => {
      if (!desenhando) return;
      apagar(event);
      event.preventDefault();
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(tipo => {
      canvas.addEventListener(tipo, () => {
        desenhando = false;
        ultimoPonto = null;
        verificarArea();
      });
    });

    $("raspadinha-reset")?.addEventListener("click", desenharCobertura);
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => { if (!revelado) desenharCobertura(); });
      observer.observe(wrap);
    } else {
      window.addEventListener("resize", () => { if (!revelado) desenharCobertura(); });
    }
    // Espera a primeira medição de layout para evitar Canvas com largura/altura zero.
    requestAnimationFrame(desenharCobertura);
  }

  function soltarConfetes() {
    const simbolos = ["♥", "✦", "✧", "♦"];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("span");
      p.className = "coracao";
      p.textContent = simbolos[i % simbolos.length];
      p.style.cssText = `left:${Math.random() * 92}vw;font-size:${12 + Math.random() * 17}px;animation-delay:${Math.random() * .9}s;color:var(${i % 2 ? "--ouro" : "--marsala"})`;
      p.addEventListener("animationend", () => p.remove(), { once: true });
      document.body.append(p);
    }
  }

  function iniciarEnvelope() {
    const botao = $("abrir-envelope"), carta = $("carta-principal");
    if (!botao || !carta) return;
    const textoCarta = $("texto-carta-principal");
    if (textoCarta) textoCarta.textContent = CONFIG.cartaPrincipal || "Com amor, Gabriel.";

    // Estado inicial explícito: a carta permanece totalmente oculta até o clique no lacre.
    botao.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    carta.hidden = true;

    botao.addEventListener("click", () => {
      const aberto = botao.getAttribute("aria-expanded") !== "true";
      botao.classList.toggle("aberto", aberto);
      botao.setAttribute("aria-expanded", String(aberto));
      carta.hidden = !aberto;
      if (aberto) {
        carta.classList.remove("carta-revelada");
        requestAnimationFrame(() => carta.classList.add("carta-revelada"));
      } else {
        carta.classList.remove("carta-revelada");
      }
    });
  }

  function iniciarCapsulas() {
    const grid = $("capsulas-grid"), modal = $("modal-capsula");
    if (!grid || !modal) return;
    grid.innerHTML = CONFIG.abraQuando.map((item, i) => `<button class="capsula" type="button" data-capsula="${i}">
      <span class="capsula-icone" aria-hidden="true">${item.icone}</span><strong>Abra quando...</strong><small>${item.tema}</small></button>`).join("");
    grid.querySelectorAll("[data-capsula]").forEach(button => button.addEventListener("click", () => {
      const item = CONFIG.abraQuando[Number(button.dataset.capsula)];
      $("modal-titulo").textContent = item.tema;
      $("modal-mensagem").textContent = item.mensagem;
      safeDialog(modal);
    }));
  }

  function iniciarQuiz() {
    const conteudo = $("quiz-conteudo"), proxima = $("quiz-proxima"), reiniciar = $("quiz-reiniciar");
    if (!conteudo || !proxima || !reiniciar) return;
    let indice = 0, pontos = 0, respondida = false;
    const pontosTexto = $("quiz-pontos"), progressoTexto = $("quiz-progresso");

    function mostrarPergunta() {
      respondida = false;
      proxima.disabled = true;
      proxima.hidden = false;
      reiniciar.hidden = true;
      proxima.textContent = indice === CONFIG.quiz.length - 1 ? "Ver resultado" : "Próxima pergunta";
      progressoTexto.textContent = `PERGUNTA ${indice + 1} DE ${CONFIG.quiz.length}`;
      pontosTexto.textContent = `${pontos} ${pontos === 1 ? "ponto" : "pontos"}`;
      const item = CONFIG.quiz[indice];
      conteudo.innerHTML = `<h3 class="quiz-pergunta">${item.pergunta}</h3><div class="quiz-opcoes">${item.opcoes.map((opcao, i) => `<button class="quiz-opcao" type="button" data-opcao="${i}">${opcao}</button>`).join("")}</div><p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>`;
      conteudo.querySelectorAll("[data-opcao]").forEach(button => button.addEventListener("click", () => responder(Number(button.dataset.opcao))));
    }
    function responder(escolha) {
      if (respondida) return;
      respondida = true;
      const item = CONFIG.quiz[indice];
      const correta = escolha === item.correta;
      if (correta) pontos++;
      conteudo.querySelectorAll("[data-opcao]").forEach((button, i) => {
        button.disabled = true;
        if (i === item.correta) button.classList.add("correta");
        else if (i === escolha) button.classList.add("errada");
      });
      $("quiz-feedback").textContent = correta ? item.elogio : `Quase! A resposta era “${item.opcoes[item.correta]}”. ${item.elogio}`;
      pontosTexto.textContent = `${pontos} ${pontos === 1 ? "ponto" : "pontos"}`;
      proxima.disabled = false;
    }
    proxima.addEventListener("click", () => {
      if (!respondida) return;
      if (indice < CONFIG.quiz.length - 1) { indice++; mostrarPergunta(); return; }
      conteudo.innerHTML = `<div class="quiz-resultado"><span class="modal-selo">♥</span><h3 class="quiz-pergunta">${pontos} de ${CONFIG.quiz.length} respostas certas!</h3><p class="quiz-feedback">${pontos === CONFIG.quiz.length ? "Você conhece cada detalhe — e eu amo isso." : "A melhor parte é que podemos continuar criando novas histórias para o próximo quiz."}</p></div>`;
      progressoTexto.textContent = "FIM DO QUIZ";
      proxima.hidden = true;
      reiniciar.hidden = false;
    });
    reiniciar.addEventListener("click", () => { indice = 0; pontos = 0; mostrarPergunta(); });
    mostrarPergunta();
  }

  function iniciarVales() {
    const grid = $("vales-grid");
    if (!grid) return;
    const chave = "nossaHistoria:vales:v1";
    let estadoEmMemoria = {};
    function lerEstado() {
      try {
        const salvo = JSON.parse(localStorage.getItem(chave) || "{}");
        return salvo && typeof salvo === "object" ? salvo : estadoEmMemoria;
      } catch { return estadoEmMemoria; }
    }
    function salvarEstado(estado) {
      estadoEmMemoria = estado;
      try { localStorage.setItem(chave, JSON.stringify(estado)); }
      catch { /* Em file:// ou navegação privada, mantém o resgate durante esta sessão. */ }
    }
    function renderizar() {
      const estado = lerEstado();
      grid.innerHTML = CONFIG.vales.map((vale, i) => {
        const usado = Boolean(estado[vale.id]);
        const data = usado ? new Date(estado[vale.id]).toLocaleDateString("pt-BR") : "";
        return `<article class="vale ${usado ? "resgatado" : ""}">
          ${usado ? `<span class="carimbo">RESGATADO · ${data}</span>` : ""}
          <span class="vale-selo" aria-hidden="true">${["✦", "▣", "♡", "⌖"][i % 4]}</span>
          <div class="vale-info"><strong>${vale.titulo}</strong><p>${vale.detalhe}</p></div>
          <button type="button" data-vale="${vale.id}">${usado ? "Desfazer" : "Resgatar"}</button>
        </article>`;
      }).join("");
      grid.querySelectorAll("[data-vale]").forEach(button => button.addEventListener("click", () => {
        const atual = lerEstado();
        const id = button.dataset.vale;
        if (atual[id]) delete atual[id]; else atual[id] = new Date().toISOString();
        salvarEstado(atual);
        renderizar();
      }));
    }
    renderizar();
  }

  function iniciarCinema() {
    const grid = $("cinema-grid");
    if (!grid) return;
    grid.innerHTML = CONFIG.cinemaGames.map(item => `<article class="cinema-item"><span>${item.tipo}</span><strong>${item.nome}</strong><p>${item.detalhe}</p></article>`).join("");
  }

  function iniciarEasterEgg() {
    const botao = $("coracao-secreto"), modal = $("modal-segredo");
    if (!botao || !modal) return;
    let cliques = 0, temporizador;
    botao.addEventListener("click", () => {
      cliques++;
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(() => { cliques = 0; }, 3500);
      botao.classList.add("batendo");
      window.setTimeout(() => botao.classList.remove("batendo"), 260);
      if (cliques >= 5) {
        cliques = 0;
        document.body.classList.add("modo-constelacao");
        $("modal-segredo-titulo").textContent = "Um segredo do nosso universo";
        $("texto-segredo").textContent = CONFIG.segredoEasterEgg;
        safeDialog(modal);
        soltarConfetes();
      }
    });
  }

  function iniciarSegredoBabi() {
    const botao = $("babi-secreto"), modal = $("modal-segredo");
    if (!botao || !modal) return;
    botao.addEventListener("click", () => {
      $("modal-segredo-titulo").textContent = "Nossa querida Babi";
      $("texto-segredo").textContent = "A bola de vôlei que ganhou nome próprio e virou parte do começo da nossa história. Entre os jogos, as conversas e as implicâncias no WhatsApp, até uma bola virou personagem importante. ♥";
      safeDialog(modal);
    });
  }

  function iniciarModais() {
    document.querySelectorAll("dialog .modal-fechar").forEach(botao => botao.addEventListener("click", () => botao.closest("dialog")?.close()));
    document.querySelectorAll("dialog.modal").forEach(dialog => dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    iniciarEntrada();
    iniciarPlayer();
    iniciarPolaroids();
    iniciarRaspadinha();
    iniciarEnvelope();
    iniciarCapsulas();
    iniciarQuiz();
    iniciarVales();
    iniciarCinema();
    iniciarEasterEgg();
    iniciarSegredoBabi();
    iniciarModais();
  });
})();
