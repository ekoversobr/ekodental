// Monta as partes repetidas das páginas durante o build do Vite (vite.config.mjs).
// Marcadores aceitos no HTML: <!--cabecalho-->, <!--rodape-->, <!--directory-->, <!--partners-->, <!--providers-->.
import { equipe, areas, areasSemPagina } from './equipe.mjs';
import { clinica, waLink, waIcon } from './clinica.mjs';

const origin = clinica.origem;
const profile = p => '/equipe/#' + p.id;
const route = area => areasSemPagina.has(area) ? null : '/' + areas[area] + '/';
const role = p => p.id.startsWith('dra-') ? 'Cirurgiã-dentista' : 'Cirurgião-dentista';
const phone = p => waLink('Olá! Vim pelo site da Eko Dental. Gostaria de consultar a disponibilidade para atendimento com ' +
  (p.id.startsWith('dra-') ? 'a ' : 'o ') + p.curto + '. Podem me orientar sobre o agendamento?');

function portrait(p, sizes = '110px') {
  if (!p.foto) return `<span class="person-initials" aria-hidden="true">${p.curto.split(' ').slice(1, 3).map(n => n[0]).join('')}</span>`;
  const path = '/imagens/equipe/' + p.foto;
  return `<picture><source type="image/webp" srcset="${path}-160.webp 160w, ${path}-400.webp 400w" sizes="${sizes}"><img src="${path}.jpg" width="400" height="500" loading="lazy" alt="${p.curto}"></picture>`;
}

function card(p) {
  const specialties = p.areas.map(area => {
    const path = route(area);
    return path ? `<a href="${path}">${area}</a>` : `<span>${area}</span>`;
  });
  return `<article class="person" id="${p.id}" data-areas="${p.areas.map(a => areas[a]).join(' ')}">
    <div class="person-head">${portrait(p)}<div><h3>${p.curto}</h3><p>CRO-PB ${p.cro}</p></div></div>
    <div class="person-areas">${specialties.join('')}</div>
    <details><summary>Conheça ${p.nome.split(' ')[0]}</summary>
      <p><strong>${p.nome}</strong> · ${role(p)}</p><p>${p.bio}</p>${p.formacao ? `<p>${p.formacao}</p>` : ''}
    </details>
    <a href="${phone(p)}" class="person-contact" data-contact-position="content" target="_blank" rel="noopener noreferrer" aria-label="Consultar disponibilidade com ${p.curto} no WhatsApp">Consultar disponibilidade <span aria-hidden="true">↗</span></a>
  </article>`;
}

function person(p) {
  return {
    '@type': 'Person', '@id': origin + profile(p), name: p.nome, alternateName: p.curto,
    url: origin + profile(p), jobTitle: role(p), description: [p.bio, p.formacao].filter(Boolean).join(' '),
    identifier: { '@type': 'PropertyValue', propertyID: 'CRO-PB', value: p.cro },
    affiliation: { '@id': origin + '/#clinica' }, knowsAbout: p.areas,
    image: p.foto ? origin + '/imagens/equipe/' + p.foto + '.jpg' : undefined
  };
}

function directory() {
  const options = Object.keys(areas).filter(a => equipe.some(p => p.areas.includes(a))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const group = (title, direction) => `<section data-team-group><h2>${title}</h2><div class="people">${equipe.filter(p => !!p.direcao === direction).map(card).join('')}</div></section>`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Dentistas da Eko Dental',
    itemListElement: equipe.map(person).map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) };
  return `<script type="application/ld+json">${JSON.stringify(list)}</script>
    <div class="directory container">
      <div class="team-filter" hidden><label for="area">Filtrar por atendimento</label>
      <select id="area"><option value="">Todos os atendimentos</option>${options.map(a => `<option value="${areas[a]}">${a}</option>`).join('')}</select>
      <span role="status"></span></div>
      ${group('Responsável técnica', true)}${group('Dentistas', false)}
    </div>`;
}

function roster(people, sizes) {
  return `<div class="roster">${people.map(p => `<a href="${profile(p)}">${portrait(p, sizes)}<span><strong>${p.curto}</strong><small>CRO-PB ${p.cro}</small><small>${p.areas.join(' · ')}</small></span><span aria-hidden="true">→</span></a>`).join('')}</div>`;
}

function serviceData(html, path, people) {
  return html.replace(/<script type="application\/ld\+json">([^<]+)<\/script>/g, (script, raw) => {
    const data = JSON.parse(raw);
    const page = (data['@graph'] || [data]).find(node => node.about?.['@type'] === 'Service');
    if (!page) return script;
    const clinic = { '@id': origin + '/#clinica', '@type': 'Dentist', name: 'Eko Dental',
      url: origin + '/', telephone: '+' + clinica.whatsapp,
      address: { '@type': 'PostalAddress', streetAddress: clinica.rua, addressLocality: 'João Pessoa',
        addressRegion: 'PB', postalCode: clinica.cep, addressCountry: 'BR' } };
    page.publisher = { '@id': clinic['@id'] };
    page.inLanguage = 'pt-BR';
    Object.assign(page.about, {
      '@id': origin + path + '#servico', url: origin + path,
      areaServed: { '@type': 'City', name: 'João Pessoa' },
      provider: [clinic, ...people.map(person)]
    });
    return '<script type="application/ld+json">' + JSON.stringify(data) + '</script>';
  });
}

const msgPadrao = 'Olá! Vim pelo site da Eko Dental e gostaria de informações.';

function cabecalho(home) {
  const a = home ? '' : '/';
  return `<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="navbar" id="navbar">
    <div class="container nav-container">
      <a href="${home ? '#inicio' : '/'}" class="logo" aria-label="Eko Dental — início">
        <img src="/img/logo-eko-dental.png" alt="Eko Dental · Odontologia Especializada" width="420" height="197">
      </a>
      <button class="mobile-menu-btn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal">
        <svg class="icon-menu" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>
        <svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.29 19.71 2.88 18.29 9.17 12 2.88 5.71 4.29 4.29l6.3 6.3 6.3-6.3z"/></svg>
      </button>
      <nav class="nav-links" id="menu-principal" aria-label="Menu principal">
        <a href="${a}#especialidades">Atendimentos</a>
        <a href="/equipe/">Equipe</a>
        <a href="${a}#estrutura">A clínica</a>
        <a href="${a}#como-chegar">Como chegar</a>
        <a class="nav-mobile-cta btn btn-primary" href="${waLink(msgPadrao)}" data-contact-position="header" target="_blank" rel="noopener noreferrer"><img src="/img/whatsapp.svg" alt="" width="19" height="19">Falar no WhatsApp</a>
      </nav>
      <a class="btn btn-primary nav-cta" href="${waLink(msgPadrao)}" data-contact-position="header" target="_blank" rel="noopener noreferrer">${waIcon} Falar no WhatsApp</a>
    </div>
  </header>`;
}

function rodape(msg) {
  return `<footer class="site-footer">
    <div class="container footer-bottom-inner">
      <span>© 2026 Eko Dental · <span class="nowrap">CNPJ ${clinica.cnpj}</span> · Responsável técnica: Dra. Caroline Chaves, cirurgiã-dentista (<span class="nowrap">CRO-PB 6742</span>) · ${clinica.rua}, Ernesto Geisel, <span class="nowrap">João Pessoa – PB</span></span>
      <div class="footer-bottom-links">
        <a href="https://www.instagram.com/ekodental_/">Instagram</a>
        <a href="/privacidade/">Política de Privacidade</a>
      </div>
    </div>
  </footer>
  <a class="whatsapp-float" hidden href="${waLink(msg || msgPadrao)}" data-contact-position="floating" target="_blank" rel="noopener noreferrer" aria-label="Falar com a Eko Dental no WhatsApp">
    <img src="/img/whatsapp.svg" width="30" height="30" alt="">
  </a>`;
}

const servicos = [
  ['/dentista-no-geisel/', 'Avaliação e check-up'],
  ['/sedacao-consciente-joao-pessoa/', 'Sedação consciente'],
  ['/implante-dentario-joao-pessoa/', 'Implantes dentários'],
  ['/extracao-de-siso-joao-pessoa/', 'Extração de siso'],
  ['/odontopediatria-joao-pessoa/', 'Dentista infantil e Espaço Kids'],
  ['/tratamento-de-canal/', 'Tratamento de canal'],
  ['/facetas-em-resina/', 'Facetas em resina']
];

function lateral(path) {
  return `<div class="sidebar-links">
            <h3>No Ernesto Geisel</h3>
            <p class="sidebar-hours">${clinica.rua} · em cima do Lojão da Econômica<br>Seg a sex, 8h às 18h · Sáb, 9h às 12h</p>
            <a href="${clinica.mapa}" data-contact-position="contact" target="_blank" rel="noopener noreferrer">Traçar rota no Google Maps ↗</a>
          </div>
          <nav class="sidebar-links" aria-labelledby="links-relacionados">
            <h3 id="links-relacionados">Outros atendimentos</h3>
            <ul>${servicos.filter(([p]) => p !== path).map(([p, n]) => `<li><a href="${p}">${n}</a></li>`).join('')}</ul>
          </nav>
          <a class="sidebar-review" href="${clinica.mapa}" target="_blank" rel="noopener noreferrer">
            <span class="sidebar-review-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></span>
            <span class="sidebar-review-text"><strong>Avaliações da Eko Dental no Google</strong><span>Veja relatos de pacientes</span></span>
            <span class="sidebar-review-arrow" aria-hidden="true">↗</span>
          </a>`;
}

// Formulário "Agende sua avaliação" (home e páginas de serviço). O site.js monta
// a mensagem, abre o WhatsApp pelo #wa-envio e dispara o evento envio_formulario.
const servicosForm = [
  ['uma avaliação', 'Avaliação / consulta geral'],
  ['sedação consciente', 'Sedação consciente'],
  ['implante dentário', 'Implantes dentários'],
  ['extração de siso', 'Extração de siso'],
  ['odontopediatria', 'Dentista infantil (Espaço Kids)'],
  ['tratamento de canal', 'Tratamento de canal'],
  ['facetas em resina', 'Facetas em resina']
];
const servicoPorPagina = {
  '/sedacao-consciente-joao-pessoa/': 'sedação consciente',
  '/implante-dentario-joao-pessoa/': 'implante dentário',
  '/extracao-de-siso-joao-pessoa/': 'extração de siso',
  '/odontopediatria-joao-pessoa/': 'odontopediatria',
  '/tratamento-de-canal/': 'tratamento de canal',
  '/facetas-em-resina/': 'facetas em resina',
  '/dentista-no-geisel/': 'uma avaliação'
};

function formulario(path) {
  const sel = servicoPorPagina[path] || 'uma avaliação';
  const opcoes = servicosForm.map(([v, n]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${n}</option>`).join('');
  return `<section class="section agendar" id="agendar" aria-labelledby="agendar-titulo">
      <div class="container">
        <div class="agendar-card">
          <div class="agendar-texto">
            <h2 id="agendar-titulo">Agende sua avaliação</h2>
            <p>Deixe seu nome e o atendimento que procura. Ao enviar, o WhatsApp abre com a sua mensagem pronta e a equipe responde no horário de atendimento.</p>
            <p class="agendar-nota">Seg a sex, 8h às 18h · Sáb, 9h às 12h<br>Responsável técnica: Dra. Caroline Chaves, CRO-PB 6742</p>
          </div>
          <form id="form-agendar" novalidate>
            <div class="campo">
              <label for="form-nome">Nome e sobrenome</label>
              <input id="form-nome" name="nome" type="text" autocomplete="name" maxlength="80" placeholder="Como podemos chamar você?" required>
            </div>
            <div class="campo">
              <label for="form-procedimento">Qual atendimento você procura?</label>
              <select id="form-procedimento" name="procedimento">${opcoes}</select>
            </div>
            <div class="campo">
              <label for="form-telefone">Telefone <span class="campo-opcional">(opcional)</span></label>
              <input id="form-telefone" name="telefone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="(83) 9 0000-0000">
              <small class="campo-ajuda">É por onde entramos em contato com você, se precisar.</small>
            </div>
            <button type="submit" class="btn btn-wa btn-large">${waIcon} Agendar pelo WhatsApp</button>
            <p id="form-aviso" class="form-aviso" role="status" aria-live="polite"></p>
          </form>
          <a id="wa-envio" class="oculto" href="${waLink('')}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">WhatsApp</a>
        </div>
      </div>
    </section>`;
}

const GTM = 'GTM-MZCGBMTL';
const gtmHead = `<!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');</script>`;
const gtmBody = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

// Consent Mode v2 (avançado): padrão negado ANTES do GTM carregar; restaura o aceite salvo.
const consentInit = `<!-- Consent Mode v2 -->
  <script>
  window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
  try{if(localStorage.getItem('ekodental_consent')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});dataLayer.push({event:'consent_granted'});}}catch(e){}
  </script>`;

// Banner de consentimento (LGPD). Mostrado só na 1ª visita (lógica em site.js).
const consentBanner = `<div id="consent-banner" class="consent-banner" hidden role="dialog" aria-label="Aviso de cookies">
    <p class="consent-text">Usamos cookies para medir resultados e melhorar sua experiência. Você escolhe. <a href="/privacidade/">Política de Privacidade</a></p>
    <div class="consent-actions">
      <button type="button" id="consent-accept" class="btn btn-primary consent-accept">Aceitar</button>
      <button type="button" id="consent-reject" class="consent-reject">Recusar</button>
    </div>
  </div>`;

export function render(html, path) {
  html = html.replace(/<head>/, () => '<head>\n  ' + consentInit + '\n  ' + gtmHead).replace(/<body([^>]*)>/, (m) => m + '\n  ' + gtmBody + '\n  ' + consentBanner);
  html = html.replace(/<!--cabecalho-->/, () => cabecalho(path === '/'));
  html = html.replace(/<!--rodape(?: msg="([^"]*)")?-->/, (_, msg) => rodape(msg));
  html = html.replace(/<!--wa:([^>]*)-->/g, (_, msg) => waLink(msg));
  html = html.replace(/<!--wa-icone-->/g, waIcon);
  html = html.replace('<!--lateral-->', () => lateral(path));
  if (html.includes('<!--formulario-->')) html = html.replace('<!--formulario-->', () => formulario(path));
  if (html.includes('<!--directory-->')) html = html.replace('<!--directory-->', directory());
  if (html.includes('<!--partners-->')) html = html.replace('<!--partners-->', roster(equipe.filter(p => !p.direcao && p.foto), '(min-width: 43rem) 160px, clamp(88px, 28vw, 124px)'));
  if (!html.includes('service-content-grid')) return html;
  const people = equipe.filter(p => p.areas.some(a => path === route(a)));
  html = serviceData(html, path, people);
  if (!html.includes('<!--providers-->')) return html;
  if (!people.length) throw Error('Sem equipe para ' + path);
  return html.replace('<!--providers-->', `<section class="editorial-card"><h2>Quem realiza esse atendimento</h2>${roster(people)}<a href="/equipe/">Conheça toda a equipe →</a></section>`);
}
