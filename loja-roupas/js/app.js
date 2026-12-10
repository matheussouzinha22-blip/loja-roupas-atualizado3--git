/* ==========================================================
   LÓGICA DO SITE
   Catálogo · filtros · carrinho com pedido único no WhatsApp
   Reels da loja · retirada local
   ========================================================== */

const $ = (sel) => document.querySelector(sel);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const zapBase = () => `https://wa.me/${CONFIG.whatsapp}`;
const porId = (id) => PRODUTOS.find((x) => x.id === id);

/* Estado */
const tamanhoEscolhido = {};   // { [produtoId]: "G" }  (opcional)
let carrinho = [];             // [{ id, tamanho, qtd }]
let modo = "Pronta Retirada";  // "Pronta Retirada" (pronta entrega) ou "Sob Encomenda"
const DESC_MODO = {
  "Pronta Retirada": "Peças em estoque, prontas para retirar na loja.",
  "Sob Encomenda": "Peças pedidas especialmente para você, com retirada na loja."
};

/* ---------- Dados da loja nas seções ---------- */
function preencherLoja() {
  $("#cTelefone").textContent = CONFIG.telefone;
  document.title = `${CONFIG.nomeLoja} — escolha no site, retire na loja`;
  $("#heroEndereco").textContent = CONFIG.endereco;
  $("#heroHorario").textContent = `Funcionamento: ${CONFIG.horarioLoja}`;
  $("#sobreEndereco").innerHTML = `${CONFIG.endereco}<br>Funcionamento: ${CONFIG.horarioLoja}`;
  $("#cEndereco").textContent = CONFIG.endereco;
  $("#cHorarioLoja").textContent = CONFIG.horarioLoja;
  $("#cHorarioRetirada").textContent = CONFIG.horarioRetirada;
  if (CONFIG.instagram) {
    const u = CONFIG.instagram.replace(/^@/, "");
    const a = $("#instagramLink");
    a.href = `https://www.instagram.com/${u}/`;
    a.textContent = `@${u}`;
    $("#instagramLinha").hidden = false;
  }
  $("#zapContato").href = `${zapBase()}?text=${encodeURIComponent("Olá! Tenho uma dúvida sobre retirada na loja.")}`;
  if (CONFIG.mapaEmbed) {
    $("#mapa").innerHTML = `<iframe src="${CONFIG.mapaEmbed}" loading="lazy" title="Mapa da loja" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  } else {
    $("#mapa").hidden = true;
  }
}

/* ---------- Placeholder quando não há foto ---------- */
function fotoHTML(produto, indice = 0) {
  const src = produto.fotos[indice];
  if (src) return `<img src="${src}" alt="${produto.nome}" loading="lazy">`;
  return `<div class="foto-vazia" style="--c:${produto.corFundo || "#2a2d33"}" role="img" aria-label="${produto.nome} (foto em breve)"><span>${produto.nome}</span></div>`;
}

/* ---------- Filtros ---------- */
const FILTROS = ["#fCategoria", "#fOcasiao"];

function montarFiltros() {
  const add = (sel, valores) => valores.forEach((v) => $(sel).insertAdjacentHTML("beforeend", `<option>${v}</option>`));
  add("#fCategoria", CATEGORIAS);
  add("#fOcasiao", OCASIOES);
  FILTROS.forEach((s) => $(s).addEventListener("change", renderCatalogo));
  $("#limparFiltros").addEventListener("click", limparFiltros);
}
function definirModo(novo) {
  modo = novo;
  document.querySelectorAll(".modo-btn").forEach((b) => {
    const ativo = b.dataset.modo === modo;
    b.classList.toggle("ativo", ativo);
    b.setAttribute("aria-pressed", ativo);
  });
  $("#modoDesc").textContent = DESC_MODO[modo];
}
function eventosModo() {
  document.querySelectorAll(".modo-btn").forEach((b) =>
    b.addEventListener("click", () => { definirModo(b.dataset.modo); renderCatalogo(); }));
  definirModo(modo);
}
function limparFiltros() { FILTROS.forEach((s) => ($(s).value = "")); renderCatalogo(); }

function produtosFiltrados() {
  const c = $("#fCategoria").value, o = $("#fOcasiao").value;
  return PRODUTOS.filter((p) =>
    p.status === modo && (!c || p.categoria === c) && (!o || p.ocasiao === o)
  );
}

/* ---------- Vitrine ---------- */
function renderCatalogo() {
  const lista = produtosFiltrados();
  $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "peça" : "peças"}`;
  const grade = $("#grade");

  if (!lista.length) {
    grade.innerHTML = `<p class="vazio">Nenhuma peça com esses filtros nesta lista. Limpe os filtros ou veja a outra lista.</p>`;
    return;
  }

  grade.innerHTML = lista.map((p) => {
    const tam = tamanhoEscolhido[p.id];
    const pronta = p.status === "Pronta Retirada";
    const thumbs = p.fotos.length > 1
      ? `<div class="thumbs">${p.fotos.map((f, i) => `<button type="button" data-thumb="${i}" aria-label="Foto ${i + 1}"><img src="${f}" alt=""></button>`).join("")}</div>`
      : "";
    const blocoTamanho = p.tamanhos.length ? `
        <fieldset>
          <legend>Tamanho (opcional)${tam ? `: ${tam}` : ""}</legend>
          <div class="opcoes">
            ${p.tamanhos.map((t) => `
              <button type="button" class="tam ${tam === t ? "ativo" : ""}" data-tam="${t}" aria-pressed="${tam === t}">${t}</button>`).join("")}
          </div>
        </fieldset>` : "";
    return `
    <article class="card" id="card-${p.id}" data-id="${p.id}">
      <div class="card-foto">
        ${fotoHTML(p, 0)}
        <span class="status ${pronta ? "pronta" : "encomenda"}">${p.status}</span>
      </div>
      ${thumbs}
      <div class="card-corpo">
        <h3>${p.nome}</h3>
        <p class="preco">${brl(p.preco)}</p>
        ${blocoTamanho}
        <button type="button" class="btn btn-escuro btn-encomendar" data-add>Adicionar ao carrinho</button>
      </div>
    </article>`;
  }).join("");
}

function eventosCatalogo() {
  $("#grade").addEventListener("click", (ev) => {
    const card = ev.target.closest(".card");
    if (!card) return;
    const p = porId(card.dataset.id);
    const tam = ev.target.closest("[data-tam]");
    const thumb = ev.target.closest("[data-thumb]");

    if (tam) {
      const v = tam.dataset.tam;
      if (tamanhoEscolhido[p.id] === v) delete tamanhoEscolhido[p.id]; else tamanhoEscolhido[p.id] = v;
      renderCatalogo();
      const el = document.querySelector(`#card-${p.id} [data-tam="${v}"]`);
      if (el) el.focus();
    } else if (thumb) {
      card.querySelector(".card-foto").firstElementChild.outerHTML = fotoHTML(p, Number(thumb.dataset.thumb));
    } else if (ev.target.closest("[data-add]")) {
      adicionar(p.id, tamanhoEscolhido[p.id] || "");
      aviso(`${p.nome} adicionada ao carrinho`);
    }
  });
}

/* ---------- Carrinho ---------- */
const CHAVE = "influence-carrinho";

function salvarCarrinho() { try { localStorage.setItem(CHAVE, JSON.stringify(carrinho)); } catch (e) {} }
function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) || "[]");
    carrinho = salvo.filter((i) => porId(i.id) && i.qtd > 0);
  } catch (e) { carrinho = []; }
}

function adicionar(id, tamanho) {
  const existente = carrinho.find((i) => i.id === id && i.tamanho === tamanho);
  if (existente) existente.qtd += 1; else carrinho.push({ id, tamanho, qtd: 1 });
  atualizarCarrinho();
}

function totalCarrinho() { return carrinho.reduce((s, i) => s + porId(i.id).preco * i.qtd, 0); }
function qtdCarrinho() { return carrinho.reduce((s, i) => s + i.qtd, 0); }

function atualizarCarrinho() {
  salvarCarrinho();
  $("#carrinhoQtd").textContent = qtdCarrinho();
  $("#carrinhoBtn").setAttribute("aria-label", `Carrinho, ${qtdCarrinho()} ${qtdCarrinho() === 1 ? "item" : "itens"}`);
  if ($("#carrinho").open) renderCarrinho();
}

function renderCarrinho() {
  const vazio = !carrinho.length;
  $("#carrinhoVazio").hidden = !vazio;
  $("#totalLinha").hidden = vazio;
  $("#modalidade").hidden = vazio;
  $("#obsLabel").hidden = vazio;
  $("#rEnviar").disabled = vazio;
  $("#total").textContent = brl(totalCarrinho());

  $("#itens").innerHTML = carrinho.map((i, idx) => {
    const p = porId(i.id);
    return `
    <li class="item">
      <div class="item-info">
        <strong>${p.nome}</strong>
        <span>${i.tamanho ? `Tamanho ${i.tamanho} · ` : ""}${brl(p.preco)}</span>
      </div>
      <div class="qtd" role="group" aria-label="Quantidade de ${p.nome}">
        <button type="button" data-menos="${idx}" aria-label="Diminuir">−</button>
        <span>${i.qtd}</span>
        <button type="button" data-mais="${idx}" aria-label="Aumentar">+</button>
      </div>
      <button type="button" class="btn-link remover" data-remover="${idx}" aria-label="Remover ${p.nome}">Remover</button>
    </li>`;
  }).join("");

  /* Complete o visual: sugestões que ainda não estão no carrinho */
  const noCarrinho = new Set(carrinho.map((i) => i.id));
  const ids = [...new Set(carrinho.flatMap((i) => porId(i.id).combina || []))].filter((id) => !noCarrinho.has(id));
  const sugestoes = ids.map(porId).filter(Boolean).slice(0, 4);
  $("#rCombina").hidden = vazio || !sugestoes.length;
  $("#rCombinaLista").innerHTML = sugestoes.map((s) =>
    `<button type="button" class="chip" data-ir="${s.id}">${s.nome} · ${brl(s.preco)}</button>`).join("");
}

function abrirCarrinho() { renderCarrinho(); $("#carrinho").showModal(); }

function montarMensagem() {
  const linhas = carrinho.map((i) => {
    const p = porId(i.id);
    const tam = p.tamanhos.length ? ` — Tamanho: ${i.tamanho || "a combinar"}` : "";
    return `• ${i.qtd}x ${p.nome}${tam} — ${brl(p.preco * i.qtd)}`;
  });
  const obs = $("#rObs").value.trim();
  let msg = `Olá! Gostaria de encomendar para retirada na loja:\n\n${linhas.join("\n")}\n\nTotal: ${brl(totalCarrinho())}\nModalidade: Retirada na Loja`;
  if (obs) msg += `\n\nObservação: ${obs}`;
  return msg;
}

function irParaPeca(id) {
  const prod = porId(id);
  if (prod) definirModo(prod.status);
  limparFiltros();
  const card = document.getElementById(`card-${id}`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("destaque");
  setTimeout(() => card.classList.remove("destaque"), 1800);
}

function eventosCarrinho() {
  $("#carrinhoBtn").addEventListener("click", abrirCarrinho);

  $("#itens").addEventListener("click", (ev) => {
    const mais = ev.target.closest("[data-mais]");
    const menos = ev.target.closest("[data-menos]");
    const rem = ev.target.closest("[data-remover]");
    if (mais) carrinho[mais.dataset.mais].qtd += 1;
    else if (menos) { const i = carrinho[menos.dataset.menos]; i.qtd -= 1; if (i.qtd <= 0) carrinho.splice(menos.dataset.menos, 1); }
    else if (rem) carrinho.splice(rem.dataset.remover, 1);
    else return;
    atualizarCarrinho();
  });

  $("#rEnviar").addEventListener("click", () => {
    if (!carrinho.length) return;
    window.open(`${zapBase()}?text=${encodeURIComponent(montarMensagem())}`, "_blank", "noopener");
    $("#carrinho").close();
  });

  $("#rCombinaLista").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-ir]");
    if (!b) return;
    $("#carrinho").close();
    irParaPeca(b.dataset.ir);
  });

  // fechar clicando fora da caixa
  $("#carrinho").addEventListener("click", (ev) => { if (ev.target.id === "carrinho") $("#carrinho").close(); });
}

/* ---------- Aviso rápido ---------- */
let avisoTimer;
function aviso(texto) {
  const el = $("#aviso");
  el.textContent = texto;
  el.classList.add("visivel");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => el.classList.remove("visivel"), 2200);
}

/* ---------- Reels da loja ---------- */
function renderReels() {
  $("#reelsLista").innerHTML = VIDEOS.map((v, i) => `
    <figure class="reel">
      <div class="reel-tela">
        <video src="${v.arquivo}" ${v.poster ? `poster="${v.poster}"` : ""} controls playsinline preload="metadata" muted
               aria-label="${v.titulo}" data-reel="${i}"></video>
        <span class="reel-vazio" aria-hidden="true">Vídeo em breve</span>
      </div>
    </figure>`).join("");

  // se o vídeo não carregar, mostra o espaço reservado
  document.querySelectorAll("video[data-reel]").forEach((v) =>
    v.addEventListener("error", () => v.closest(".reel-tela").classList.add("sem-video")));
}

/* ---------- FAQ ---------- */
function renderFaq() {
  $("#faq").innerHTML = FAQ.map((f) => `<details><summary>${f.p}</summary><p>${f.r}</p></details>`).join("");
}

/* ---------- Menu mobile ---------- */
function menuMobile() {
  const btn = $("#menuBtn"), menu = $("#menu");
  btn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { menu.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); }
  });
}

/* ---------- Início ---------- */
preencherLoja();
montarFiltros();
eventosModo();
eventosCatalogo();
carregarCarrinho();
eventosCarrinho();
atualizarCarrinho();
renderCatalogo();
renderReels();
renderFaq();
menuMobile();
