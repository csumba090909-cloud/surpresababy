// Frases, promessas e playlist: sem bibliotecas externas e com fallback offline.
(() => {
  const $ = id => document.getElementById(id);

  const listas = { amor: CONFIG.frasesAmor, forca: CONFIG.frasesForca };
  let aba = "amor", ultima = -1;
  const sortear = () => {
    const lista = listas[aba];
    if (!lista || !lista.length) return;
    let i;
    do { i = Math.floor(Math.random() * lista.length); } while (i === ultima && lista.length > 1);
    ultima = i;
    $("frase-texto").textContent = lista[i];
  };
  document.querySelectorAll("[data-aba]").forEach(botao => botao.addEventListener("click", () => {
    aba = botao.dataset.aba;
    document.querySelectorAll("[data-aba]").forEach(item => item.classList.toggle("ativa", item === botao));
    ultima = -1;
    sortear();
  }));
  const outraFrase = $("outra-frase");
  if (outraFrase) outraFrase.addEventListener("click", sortear);
  sortear();

  const promessas = $("promessas");
  if (promessas) promessas.innerHTML = CONFIG.promessas.map((p, i) => `<li><b>${i + 1}</b><span>${p}</span></li>`).join("");

  const lista = $("playlist");
  if (!lista) return;
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  lista.innerHTML = CONFIG.playlist.map((m, i) => {
    const termo = encodeURIComponent(m.busca || `${m.titulo} ${m.artista}`);
    const spotify = `https://open.spotify.com/search/${termo}`;
    const youtube = `https://www.youtube.com/results?search_query=${termo}`;
    const capa = escapeHtml(m.capa || "");
    const capaFallback = escapeHtml(m.capaFallback || "");
    const fonteCapa = escapeHtml(m.fonteCapa || m.appleMusic || "#");
    const appleMusic = escapeHtml(m.appleMusic || "#");
    return `<li class="faixa" data-index="${i}">
      <a class="capa-link" href="${fonteCapa}" target="_blank" rel="noopener noreferrer" aria-label="Ver origem da capa de ${escapeHtml(m.album || m.titulo)}">
        <span class="capa-disco">
          <img src="${capa}" data-fallback-src="${capaFallback}" alt="Capa do álbum ${escapeHtml(m.album || m.titulo)}" loading="lazy" decoding="async">
          <span class="capa-fallback" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        </span>
      </a>
      <div class="info"><strong>${escapeHtml(m.titulo)}</strong><small>${escapeHtml(m.artista)}</small>
        <small class="album-nome">Álbum: ${escapeHtml(m.album || "Single")}</small>
        <div class="acoes">
          <button class="btn btn-mini" type="button" data-faixa="${i}">Selecionar no vinil</button>
          <button class="btn btn-mini btn-previa" type="button" data-previa-faixa="${i}">▶ Prévia local 20s</button>
          <a class="link-oficial" href="${appleMusic}" target="_blank" rel="noopener noreferrer">Apple Music ↗</a>
          <a href="${spotify}" target="_blank" rel="noopener noreferrer">Spotify ↗</a>
          <a href="${youtube}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
        </div>
        <small class="previa-status" aria-live="polite">A prévia oficial pode ser aberta no Apple Music. Para ouvir aqui, adicione o MP3 local.</small>
      </div></li>`;
  }).join("");

  lista.querySelectorAll(".capa-disco img").forEach(img => {
    const mostrarFallback = () => {
      const capaAlternativa = img.dataset.fallbackSrc;
      if (capaAlternativa && img.dataset.fallbackTentado !== "true") {
        img.dataset.fallbackTentado = "true";
        img.src = capaAlternativa;
        return;
      }
      img.closest(".capa-disco")?.classList.add("sem-capa");
    };
    img.addEventListener("error", mostrarFallback);
    img.addEventListener("load", () => img.closest(".capa-disco")?.classList.remove("sem-capa"));
    // Também cobre imagens que falharam muito cedo, antes da instalação do listener.
    if (img.complete && img.naturalWidth === 0) mostrarFallback();
  });
  lista.addEventListener("click", event => {
    const previa = event.target.closest("[data-previa-faixa]");
    if (previa) {
      document.dispatchEvent(new CustomEvent("playlist:previa", { detail: { index: Number(previa.dataset.previaFaixa) } }));
      return;
    }
    const botao = event.target.closest("[data-faixa]");
    if (!botao) return;
    document.dispatchEvent(new CustomEvent("playlist:selecionar", {
      detail: { index: Number(botao.dataset.faixa) }
    }));
  });
})();
