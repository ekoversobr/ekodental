// Equipe da Eko Dental (Ernesto Geisel).
// Fichas dos profissionais que também atendem na Eko Clínica reaproveitadas com ok do Josenildo (2026-12-15).
// Não publique CRO, especialidade ou foto de alguém sem confirmação.

export const areas = {
  'Clínica geral': 'dentista-no-geisel',
  'Sedação consciente': 'sedacao-consciente-joao-pessoa',
  'Endodontia': 'tratamento-de-canal',
  'Implantodontia': 'implante-dentario-joao-pessoa',
  'Cirurgia bucomaxilofacial': 'cirurgia-bucomaxilofacial',
  'Ortodontia': 'ortodontia',
  'Reabilitação oral': 'reabilitacao-oral'
};

// Áreas que aparecem na ficha antes de a página do serviço existir (fase 2).
export const areasSemPagina = new Set(['Cirurgia bucomaxilofacial', 'Ortodontia', 'Reabilitação oral']);

export const profissionais = [
  {
    id: 'dra-caroline', nome: 'Caroline Chaves de Araújo', curto: 'Dra. Caroline Chaves',
    cro: '6742', direcao: true, foto: 'caroline-eko', status: 'publicado',
    areas: ['Clínica geral', 'Sedação consciente'],
    bio: 'Responsável técnica da Eko Dental. Caroline atende em clínica geral e acolhe quem tem receio de ir ao dentista. Na consulta, avalia se a sedação consciente com óxido nitroso é uma opção para você.'
  },
  {
    id: 'dr-elielton', nome: 'Elielton Carvalho', curto: 'Dr. Elielton Carvalho',
    cro: '7217', foto: 'elielton', status: 'publicado', areas: ['Endodontia'],
    bio: 'Elielton avalia a origem da dor de dente e explica quando o tratamento de canal é indicado. Também atende quem chega com encaminhamento de outro dentista.'
  },
  {
    id: 'dr-murilo', nome: 'Murilo Quintão dos Santos', curto: 'Dr. Murilo Quintão',
    cro: '5397', foto: 'murilo', status: 'publicado', areas: ['Implantodontia', 'Cirurgia bucomaxilofacial'],
    bio: 'Atua em Implantodontia e Cirurgia Bucomaxilofacial. Avalia pacientes interessados em implantes ou com encaminhamento para avaliação cirúrgica.'
  },
  {
    id: 'dra-rebecca', nome: 'Rebecca Andrade', curto: 'Dra. Rebecca Andrade',
    cro: '6567', foto: 'rebecca', status: 'publicado', areas: ['Clínica geral', 'Reabilitação oral'],
    bio: 'Rebecca atende em consultas de rotina e avalia quem sente dificuldade para mastigar. Quando o cuidado envolve vários dentes, ela explica por onde começar e como organizar as etapas do tratamento.'
  },
  {
    id: 'dra-wanessa', nome: 'Wanessa Oliveira', curto: 'Dra. Wanessa Oliveira',
    cro: '6550', foto: 'wanessa', status: 'publicado', areas: ['Ortodontia'],
    bio: 'Atua em Ortodontia, com atenção ao alinhamento dos dentes e ao encaixe da mordida.'
  }
];

export const equipe = profissionais.filter(p => p.status === 'publicado').sort((a, b) =>
  Number(!!b.direcao) - Number(!!a.direcao) || a.nome.localeCompare(b.nome, 'pt-BR'));
for (const p of equipe) {
  if (!/^\d+$/.test(p.cro) || p.areas.some(a => !areas[a])) throw Error('Cadastro incompleto de ' + p.nome);
}
