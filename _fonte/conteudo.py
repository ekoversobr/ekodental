# Conteúdo do site da Eko Dental.
# Edite aqui e rode `python3 _fonte/gerar_site.py` na raiz do repositório.

CLINICA = {
    "nome": "Eko Dental",
    "whatsapp": "5583999843311",
    "telefone_exibicao": "(83) 99984-3311",
    "rua": "Av. Valdemar Naziazeno, 940",
    "bairro": "Ernesto Geisel",
    "bairro_curto": "Geisel",
    "cidade": "João Pessoa",
    "uf": "PB",
    "cep": "58075-000",
    "rt_nome": "Dra. Caroline Chaves",
    "rt_cargo": "Cirurgiã-dentista",
    "rt_cro": "CRO-PB 6742",
    "horario_curto": "Seg a sex, 8h às 18h · Sáb, 9h às 12h",
    "url_base": "https://ekoversobr.github.io/ekodental/",
    "gtm": "GTM-P57ZS496",
    "logo": "logo-eko-dental.png",
    # Cartão de autoridade (home, LPs e /links/). Atualize os números quando mudarem.
    "instagram": "ekodental_",
    "instagram_seguidores": "+6,2 mil",
    "google_maps_url": "https://maps.app.goo.gl/pzKZrgSWezm5cewS7",
    "google_nota": "5,0",
    "google_avaliacoes": 90,
}

TRATAMENTOS = [
    {"slug": "sedacao-consciente", "nome": "Sedação consciente", "servico_msg": "sedação consciente",
     "h1": "Sedação consciente no Geisel",
     "sub": "Para quem tem medo de dentista: você fica relaxado e acordado durante o tratamento.",
     "description": "Sedação consciente no Geisel, João Pessoa. Agende sua avaliação na Eko Dental pelo WhatsApp."},
    {"slug": "implantes-dentarios", "nome": "Implantes dentários", "servico_msg": "implante dentário",
     "h1": "Implante dentário no Geisel",
     "sub": "Reponha dentes perdidos com uma solução fixa. O plano e o orçamento saem na avaliação.",
     "description": "Implante dentário no Geisel, João Pessoa. Agende sua avaliação na Eko Dental pelo WhatsApp."},
    {"slug": "tratamento-de-canal", "nome": "Tratamento de canal", "servico_msg": "tratamento de canal",
     "h1": "Tratamento de canal no Geisel",
     "sub": "Trate o dente por dentro e mantenha o seu dente natural.",
     "description": "Tratamento de canal no Geisel, João Pessoa. Agende sua avaliação na Eko Dental pelo WhatsApp."},
    {"slug": "extracao-de-siso", "nome": "Extração de siso", "servico_msg": "extração de siso",
     "h1": "Extração de siso no Geisel",
     "sub": "Siso doendo ou sem espaço para nascer? Com opção de sedação consciente.",
     "description": "Extração de siso no Geisel, João Pessoa, com opção de sedação consciente. Agende pelo WhatsApp."},
    {"slug": "facetas-em-resina", "nome": "Facetas em resina", "servico_msg": "facetas em resina",
     "h1": "Facetas em resina no Geisel",
     "sub": "Ajuste cor, formato e pequenos espaços dos dentes da frente.",
     "description": "Facetas em resina no Geisel, João Pessoa. Agende sua avaliação na Eko Dental pelo WhatsApp."},
]

# Mensagem dos botões da página principal (o site acrescenta o código de atendimento no fim).
MSG_HOME = ("Olá, tudo bem? Cliquei no anúncio da Eko Dental no Google, fui ao site e cliquei "
            "no botão do WhatsApp e gostaria de mais informações.")

# Endereços antigos (versão anterior do site, ainda usados em anúncios e sitelinks)
# que passam a redirecionar para as páginas novas. "" = página principal.
REDIRECIONAMENTOS = {
    "agendamento.html": "",
    "clinica.html": "",
    "contato.html": "",
    "servicos.html": "",
    "implante-dentario.html": "implantes-dentarios/",
    "sedacao-consciente.html": "sedacao-consciente/",
    "sedacao-infantil.html": "sedacao-consciente/",
    "tratamento-de-canal.html": "tratamento-de-canal/",
    "extracao-de-siso.html": "extracao-de-siso/",
    "facetas-em-resina.html": "facetas-em-resina/",
    "aparelhos-ortodonticos.html": "",
    "odontopediatria.html": "",
    "limpeza-dental.html": "",
    "clareamento-dental.html": "",
}

# Página /links/ (link da bio do Instagram).
LINKS = {
    "razao_social": "Eko Dental",
    "cnpj": "32.874.403/0001-56",
    "direcao": "Dra. Caroline Chaves, cirurgiã-dentista (CRO-PB 6742)",
    "chamada": "Dentistas no Geisel · João Pessoa",
    "referencia": "Em cima do Lojão da Econômica do Geisel",
    # Diferencial que aparece como selo no topo. Deixe "" para não mostrar.
    "extra": "",
    "avaliacoes_url": "https://g.page/r/CXI8iPUpT0s-EBM",
    # Recesso: o aviso some sozinho depois de "recesso_ate" (AAAA-MM-DD). Deixe "" para não mostrar.
    "recesso_texto": "Recesso de fim de ano: fechada de 22/12/2026 a 06/01/2027. Voltamos dia 07/01.",
    "recesso_dias": ["2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-05", "2027-01-06"],
    "recesso_ate": "2027-01-06",
}

# Mensagem padrão de quem vem pelo Instagram (o site acrescenta o código de atendimento no fim).
MSG_INSTAGRAM = "Olá! Vim pelo Instagram da Eko Dental e gostaria de agendar uma avaliação."

# Cartões de serviço da /links/. "icone" = nome do desenho em gerar_site.py; "cor" = classe do quadradinho.
SERVICOS_LINKS = [
    {"nome": "Sedação Consciente", "sub": "Para quem tem medo de dentista", "icone": "coracao", "cor": "verde",
     "msg": "sedação consciente"},
    {"nome": "Implantes", "sub": "Reponha dentes perdidos", "icone": "implante", "cor": "anil",
     "msg": "implante dentário"},
    {"nome": "Tratamento de Canal", "sub": "Mantenha o dente natural", "icone": "raio", "cor": "rosa",
     "msg": "tratamento de canal"},
    {"nome": "Extração de Siso", "sub": "Com opção de sedação", "icone": "dente", "cor": "azul",
     "msg": "extração de siso"},
    {"nome": "Facetas em Resina", "sub": "Cor e formato dos dentes", "icone": "brilho", "cor": "amarelo",
     "msg": "facetas em resina"},
    {"nome": "Avaliação Geral", "sub": "Consulta, check-up e orçamento", "icone": "prancheta", "cor": "ciano",
     "msg": "check-up geral"},
]
