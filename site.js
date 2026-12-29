/*
 * Eko Dental: código de atendimento nos links do WhatsApp.
 *
 * 1. Quando o visitante chega por um anúncio do Google, o endereço traz o
 *    parâmetro gclid. O site gera um código curto (ex.: ED7F3K) e guarda os
 *    dois no navegador por 90 dias.
 * 2. Se ENDPOINT estiver preenchido, o par código + gclid é enviado uma vez
 *    para a planilha (aba "Cliques do site"). Nenhum dado pessoal é enviado.
 * 3. Todos os links com data-wa recebem o código no fim da mensagem.
 * 4. No clique, envia o evento "whatsapp_click" para o dataLayer (GTM).
 */
(function () {
  "use strict";

  var ENDPOINT = "https://script.google.com/macros/s/AKfycbzAQcFKkAc1RmFeJC_siqHk9p9Gxpexc7d5bweNhiVCLseXVfucglDh6vm9ZRaSzxBhjQ/exec"; // App da Web do Apps Script da planilha da Eko Dental
  var CHAVE = "ekodental_atendimento";
  var VALIDADE_MS = 90 * 24 * 60 * 60 * 1000;

  function gerarCodigo() {
    var letras = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var c = "ED";
    for (var i = 0; i < 4; i++) c += letras.charAt(Math.floor(Math.random() * letras.length));
    return c;
  }

  function ler() {
    try {
      var d = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      if (d.criado && Date.now() - d.criado > VALIDADE_MS) return {};
      return d;
    } catch (e) { return {}; }
  }

  function gravar(d) {
    try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) { /* navegação privada */ }
  }

  var params = new URLSearchParams(location.search);
  var gclid = params.get("gclid");
  var dados = ler();

  if (gclid && gclid !== dados.gclid) {
    dados = { codigo: gerarCodigo(), gclid: gclid, criado: Date.now(), enviado: false };
  } else if (!dados.codigo) {
    dados = { codigo: gerarCodigo(), gclid: "", criado: Date.now(), enviado: false };
  }
  gravar(dados);

  if (ENDPOINT && dados.gclid && !dados.enviado) {
    try {
      fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ codigo: dados.codigo, gclid: dados.gclid, pagina: location.pathname })
      });
      dados.enviado = true;
      gravar(dados);
    } catch (e) { /* segue sem registrar */ }
  }

  function pushEvento(nome, extra) {
    window.dataLayer = window.dataLayer || [];
    var d = { event: nome, origem_anuncio: dados.gclid ? "google_ads" : "outra" };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }

  // Formulário "Agende sua avaliação" (home e páginas de serviço). Monta a mensagem,
  // abre o WhatsApp pelo link real #wa-envio e dispara o evento próprio
  // "envio_formulario" (NÃO o whatsapp_click), para a meta de formulário não se
  // sobrepor à meta de contato (um clique = uma conversão).
  var form = document.getElementById("form-agendar");
  var envio = document.getElementById("wa-envio");
  if (form && envio) {
    var servicoPagina = document.body.getAttribute("data-servico");
    if (servicoPagina && form.procedimento) {
      for (var o = 0; o < form.procedimento.options.length; o++) {
        if (form.procedimento.options[o].value === servicoPagina) { form.procedimento.selectedIndex = o; break; }
      }
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var aviso = document.getElementById("form-aviso");
      var nome = form.nome.value.trim().replace(/\s+/g, " ");
      if (nome.length < 2) {
        if (aviso) aviso.textContent = "Informe seu nome para continuar.";
        form.nome.focus();
        return;
      }
      var proc = form.procedimento.value;
      var tel = form.telefone ? form.telefone.value.trim().replace(/\s+/g, " ") : "";
      var pedido = proc === "uma avaliação" ? "agendar uma avaliação" : "agendar uma avaliação de " + proc;
      var msg = "Olá, tudo bem? Me chamo " + nome + ". Vim pelo site da Eko Dental e gostaria de " + pedido + ".";
      if (tel) msg += " Meu telefone para contato: " + tel + ".";
      msg += " (cód. " + dados.codigo + ")";
      envio.href = "https://wa.me/" + envio.href.split("wa.me/")[1].split("?")[0] + "?text=" + encodeURIComponent(msg);
      pushEvento("envio_formulario", { metodo: "formulario", procedimento: proc, telefone: tel ? "sim" : "nao", pagina: location.pathname, codigo: dados.codigo });
      if (aviso) aviso.textContent = "Abrindo o WhatsApp…";
      envio.click();
    });
  }

  var links = document.querySelectorAll("a[data-wa], a[href^=\"https://wa.me/\"]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.id === "wa-envio") continue; // link do formulário: já tratado acima, não contar como "Contato"
    try {
      var url = new URL(a.href);
      var texto = url.searchParams.get("text") || "";
      // encodeURIComponent (e não searchParams.set) para os espaços virarem %20, não "+".
      a.href = url.origin + url.pathname + "?text=" +
        encodeURIComponent(texto + " (cód. " + dados.codigo + ")");
    } catch (e) { /* mantém o link original */ }

    a.addEventListener("click", function (ev) {
      pushEvento("whatsapp_click", {
        metodo: "botao",
        servico: ev.currentTarget.getAttribute("data-servico") || document.body.getAttribute("data-servico") || ""
      });
    });
  }
  // Página /links/: selo "Aberto agora / Fechado" pelo horário de João Pessoa
  // e aviso de recesso que some sozinho depois da data.
  var status = document.getElementById("lk-status");
  if (status) {
    try {
      var partes = {};
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Fortaleza", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false
      }).formatToParts(new Date()).forEach(function (p) { partes[p.type] = p.value; });
      var hoje = partes.year + "-" + partes.month + "-" + partes.day;
      var min = (parseInt(partes.hour, 10) % 24) * 60 + parseInt(partes.minute, 10);
      var dia = partes.weekday; // Mon..Sun
      var recesso = (status.getAttribute("data-recesso") || "").split(",");
      var aberto = recesso.indexOf(hoje) === -1 && (
        (["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(dia) !== -1 && min >= 480 && min < 1080) ||
        (dia === "Sat" && min >= 540 && min < 720));
      status.textContent = aberto ? "Aberto agora" : "Fechado agora · deixe sua mensagem";
      status.className = "lk-status " + (aberto ? "aberto" : "fechado");
      status.hidden = false;
      var aviso = document.querySelector(".lk-recesso");
      if (aviso && hoje > aviso.getAttribute("data-ate")) aviso.hidden = true;
    } catch (e) { /* navegador antigo: sem selo */ }
  }

  // Banner de consentimento (LGPD) — Consent Mode v2 avançado.
  // O padrão "negado" e a restauração do aceite salvo ficam no <head> (render.mjs).
  // Aqui só mostramos a faixa na 1ª visita e tratamos os cliques.
  var cbEl = document.getElementById("consent-banner");
  if (cbEl) {
    var CB_KEY = "ekodental_consent";
    var cbSaved = null;
    try { cbSaved = localStorage.getItem(CB_KEY); } catch (e) { cbSaved = null; }
    if (!cbSaved) {
      cbEl.hidden = false;
      var cbAceitar = document.getElementById("consent-accept");
      var cbRecusar = document.getElementById("consent-reject");
      if (cbAceitar) cbAceitar.addEventListener("click", function () {
        try { localStorage.setItem(CB_KEY, "granted"); } catch (e) { /* navegação privada */ }
        if (typeof gtag === "function") {
          gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "consent_granted" });
        cbEl.hidden = true;
      });
      if (cbRecusar) cbRecusar.addEventListener("click", function () {
        try { localStorage.setItem(CB_KEY, "denied"); } catch (e) { /* navegação privada */ }
        cbEl.hidden = true;
      });
    }
  }
})();
