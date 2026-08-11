export interface ResponsiveImage {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export interface CompanyValue {
  id: string;
  index: string;
  titlePrefix: string;
  highlight: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string[];
  activitySections: ServiceActivitySection[];
  image: ResponsiveImage;
}

export interface ServiceActivityItem {
  text: string;
  fullWidth?: boolean;
  preferredColumn?: "left" | "right";
}

export interface ServiceActivitySection {
  title?: string;
  items: ServiceActivityItem[];
}

export interface SocialLink {
  label: string;
  url: string | null;
}

const imageWidth = 1600;
const imageHeight = 1100;

/**
 * Monta uma imagem responsiva a partir de uma fotografia remota centralizada.
 */
function createResponsiveImage(photoId: string, alt: string): ResponsiveImage {
  const baseUrl = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&q=82`;

  return {
    src: `${baseUrl}&w=1400`,
    srcSet: `${baseUrl}&w=720 720w, ${baseUrl}&w=1100 1100w, ${baseUrl}&w=1600 1600w`,
    alt,
    width: imageWidth,
    height: imageHeight,
  };
}

/**
 * Monta uma imagem responsiva a partir de um asset local da pasta public.
 */
function createLocalResponsiveImage(src: string, alt: string): ResponsiveImage {
  return {
    src,
    srcSet: `${src} 1600w`,
    alt,
    width: imageWidth,
    height: imageHeight,
  };
}

export const navigationLinks: NavigationLink[] = [
  { label: "A Consult", href: "/#a-consult" },
  { label: "Valores", href: "/#valores" },
  { label: "Serviços", href: "/servicos" },
  { label: "Contato", href: "/contato" },
];

export const heroImage = createLocalResponsiveImage(
  "/images/recepcao.png",
  "Escritório corporativo moderno com mesas de trabalho e iluminação natural.",
);

export const finalCtaImage = createResponsiveImage(
  "photo-1497366811353-6870744d04b2",
  "Ambiente corporativo contemporâneo preparado para reuniões executivas.",
);

export const companyStoryImage = createResponsiveImage(
  "photo-1556761175-4b46a572b786",
  "Reunião executiva em ambiente corporativo com análise de documentos.",
);

export const companyValues: CompanyValue[] = [
  {
    id: "especialistas",
    index: "01.",
    titlePrefix: "Somos",
    highlight: "ESPECIALISTAS.",
    description:
      "Aplicamos nosso profundo conhecimento e experiência, distinguindo o que é importante na resolução das questões mais complexas.",
    image: {
      src: "/images/somos_especialistas.png",
      alt: "Profissionais trabalhando com análise e conhecimento.",
    },
  },
  {
    id: "enfoque-global",
    index: "02.",
    titlePrefix: "Mantemos um",
    highlight: "ENFOQUE GLOBAL.",
    description: "Conectados globalmente, enxergamos o grande cenário provendo uma perspectiva diferenciada.",
    image: {
      src: "/images/enfoque_global.png",
      alt: "Profissionais conectados por uma rede global.",
    },
  },
  {
    id: "visao-de-futuro",
    index: "03.",
    titlePrefix: "Temos",
    highlight: "VISÃO DE FUTURO.",
    description:
      "Apoiamos o sucesso dos clientes antecipando o inesperado. Somos proativos esclarecendo implicações e oportunidades.",
    image: {
      src: "/images/visao_futuro.png",
      alt: "Profissionais analisando oportunidades e estratégias futuras.",
    },
  },
  {
    id: "agregamos-valor",
    index: "04.",
    titlePrefix: "Agregamos",
    highlight: "VALOR.",
    description:
      "Ouvimos e fazemos as perguntas certas aos clientes. Nossa atuação otimiza tempo valioso e constrói vantagens competitivas.",
    image: {
      src: "/images/valor.png",
      alt: "Equipe analisando crescimento e geração de valor.",
    },
  },
  {
    id: "entusiastas",
    index: "05.",
    titlePrefix: "Somos",
    highlight: "ENTUSIASTAS.",
    description:
      "Comprometimento com a excelência da concepção à entrega. Nossa meta é simplificar e identificar respostas claras e corretas, comunicando-as de forma positiva.",
    image: {
      src: "/images/entusiastas.png",
      alt: "Equipe comemorando resultados.",
    },
  },
];

export const services: ServiceItem[] = [
  {
    id: "abertura-encerramento-empresas",
    index: "01.",
    slug: "abertura-e-encerramento-de-empresas",
    title: "Abertura e Encerramento de Empresas",
    shortDescription:
      "Apoio societário para constituição, reorganização e encerramento de empresas.",
    description: [
      "Entre os tipos de registro de aberturas de empresas, segue abaixo alguns de nossos conhecimentos técnicos:",
    ],
    activitySections: [
      {
        items: [
          {
            text: "Com profundo conhecimento nas leis que regem a atividade mercantil, estamos aptos a oferecer serviços de reorganização societária, desde uma Microempresa até mesmo empresas de Capital aberto (S.A).",
            fullWidth: true,
          },
          { text: "Sociedade Simples Ltda (Profissionais Regulamentados).", fullWidth: true },
          { text: "Sociedade Empresarial Ltda.", fullWidth: true },
          { text: "Micro Empreendedor Individual.", fullWidth: true },
          { text: "Sociedade por Ações." },
        ],
      },
    ],
    image: createLocalResponsiveImage(
      "/images/abertura_encerramento_empresas.png",
      "Executivos revisando documentos societários em uma reunião.",
    ),
  },
  {
    id: "recursos-humanos",
    index: "02.",
    slug: "recursos-humanos",
    title: "Recursos Humanos",
    shortDescription:
      "Gestão trabalhista orientada à redução de riscos, encargos e exposição fiscal.",
    description: [
      "Com as recentes mudanças introduzidas no ambiente trabalhista, temos como objetivo reduzir os encargos trabalhistas que suprem os lucros das empresas. Nossos especialistas têm como meta a diminuição dos riscos de ações fiscais e trabalhistas, maximizando os lucros e oferecendo aos clientes serviços de qualidade. Dentre os mais variados tipos de serviços destacamos alguns para elucidar nossa capacidade:",
    ],
    activitySections: [
      {
        items: [
          { text: "Acompanhamento da legislação." },
          { text: "Planejamento tributário." },
          { text: "Admissões e demissões." },
          { text: "Elaboração de folha de pagamento." },
          { text: "Declarações exigidas pela legislação." },
          { text: "Atendimento/Orientação às dúvidas de Clientes." },
          { text: "Representar clientes perante órgãos públicos." },
          { text: "Parcelamento de débitos." },
          { text: "Providenciar certidões negativas de débitos (CND) junto aos órgãos públicos.", fullWidth: true },
        ],
      },
    ],
    image: createLocalResponsiveImage(
      "/images/rh.png",
      "Equipe corporativa reunida em ambiente de trabalho contemporâneo.",
    ),
  },
  {
    id: "planejamento-tributario-fiscal",
    index: "03.",
    slug: "planejamento-tributario-e-fiscal",
    title: "Planejamento Tributário e Fiscal",
    shortDescription:
      "Estratégia fiscal, conformidade e gestão de riscos para operações nacionais e internacionais.",
    description: [
      "Assessoramos nossos clientes em diferentes tipos de tributos que incidem sobre várias operações nacionais e internacionais, inclusive setores específicos da economia.",
      "Nossos profissionais especializados, além de metodologias e ferramentas globais, ajudam nossos clientes a criar fundamentos sólidos em relação à conformidade e divulgação, a estratégias organizacionais sustentáveis e a protocolos eficazes de gestão de riscos que ajudam sua empresa a realizar seu potencial:",
    ],
    activitySections: [
      {
        items: [
          { text: "Cálculo de impostos, declarações e guias de recolhimento.", preferredColumn: "left" },
          { text: "Implantação de Nota Fiscal Eletrônica.", preferredColumn: "left" },
          {
            text: "Cálculo e preparação de declarações de Imposto de Renda (Pessoa Jurídica e Pessoa Física).",
            preferredColumn: "left",
          },
          { text: "Livros fiscais e obrigações fiscais acessórias.", preferredColumn: "left" },
          { text: "Implantação do Sped Fiscal.", preferredColumn: "left" },
          {
            text: "Risco fiscal: identificação e priorização dos principais riscos e assistência no acompanhamento de controles e ações corretivas.",
            preferredColumn: "right",
          },
          {
            text: "Contabilidade fiscal: apoio a cálculos trimestrais e anuais de provisão fiscal, validação de contas fiscais no balanço patrimonial e implantação de novas normas contábeis segundo as IFRS e/ou práticas contábeis locais.",
            preferredColumn: "right",
          },
          {
            text: "Desempenho da função fiscal: melhoria de estratégia operacional e plano organizacional, processos e controles fiscais e eficácia de dados e sistemas.",
            preferredColumn: "right",
          },
        ],
      },
    ],
    image: createLocalResponsiveImage(
      "/images/planejamento_tributario.png",
      "Documentos financeiros organizados para análise tributária corporativa.",
    ),
  },
  {
    id: "consultoria-contabil-auditoria",
    index: "04.",
    slug: "consultoria-contabil-e-auditoria",
    title: "Consultoria Contábil e Auditoria",
    shortDescription:
      "Transparência para decisões financeiras, auditoria e leitura clara dos impactos contábeis.",
    description: [
      "Ajudamos sua empresa a enfrentar mudanças e obstáculos. Transparência gera clareza. Clareza gera confiança.",
      "Ajudamos a Diretoria Financeira, os Comitês de Auditoria, a Tesouraria e outros executivos da área financeira a compreender as alterações ainda pendentes e avaliar seu impacto nas empresas. Podemos ajudar em muitos dos problemas críticos enfrentados atualmente por sua empresa.",
    ],
    activitySections: [
      {
        items: [
          { text: "Processamento da Contabilidade.", preferredColumn: "left" },
          { text: "Ativo Fixo.", preferredColumn: "left" },
          { text: "Análise e conciliação das Contas.", preferredColumn: "left" },
          { text: "Implantação do Sped Contábil.", preferredColumn: "left" },
          { text: "Implantação de novas normas contábeis.", preferredColumn: "left" },
          { text: "Controle contábil ou apoio a processos.", preferredColumn: "left" },
          { text: "Conformidade e Apresentação de Relatórios Contábeis.", preferredColumn: "left" },
          { text: "Experiência contábil durante processos de due diligence financeira.", preferredColumn: "left" },
          { text: "Custos e Controle dos estoques.", preferredColumn: "right" },
          { text: "Demonstrações Contábeis Obrigatórias.", preferredColumn: "right" },
          { text: "Relatórios Gerenciais.", preferredColumn: "right" },
          { text: "Apoio na conversão para as normas IFRS.", preferredColumn: "right" },
          { text: "Serviços de Mudança Climática e Sustentabilidade.", preferredColumn: "right" },
          { text: "Serviços de Consultoria Contábil Financeira.", preferredColumn: "right" },
          { text: "Auditoria de Demonstrações Financeiras.", preferredColumn: "right" },
        ],
      },
    ],
    image: createLocalResponsiveImage(
      "/images/consultoria_contabil.png",
      "Profissional analisando documentos contábeis em uma mesa de trabalho.",
    ),
  },
  {
    id: "compensacao-impostos",
    index: "05.",
    slug: "compensacao-de-impostos",
    title: "Compensação de Impostos",
    shortDescription:
      "Revisão fiscal tributária para recuperação de valores e redução da carga tributária.",
    description: [
      "A menina dos olhos da Consult Soluções Empresariais tem como objetivo a Revisão Fiscal Tributária redução dos custos da empresa por meio da recuperação de valores tributários recolhidos indevidamente, além da Revisão Fiscal Tributária a análise de todas as operações e prestações da empresa que permitirá diagnosticar e verificar os incentivos fiscais e/ou benefícios fiscais que podem ser utilizados pela empresa para redução da carga tributária. Quanto à efetivação do benefício econômico-financeiro, serão procedidos todos os seguintes trâmites administrativos:",
    ],
    activitySections: [
      {
        items: [
          {
            text: "Constituição dos Créditos: Instrução do processo administrativo junto a Secretaria da Receita Federal por meio da elaboração do Pedido de Restituição e Declaração de Compensação (PER/DCOMP), com transcrição das informações pertinentes aos créditos extemporâneos.",
            fullWidth: true,
          },
          {
            text: "Aproveitamento dos Créditos: Vinculação dos débitos fiscais vencidos (Com cálculo dos encargos legais) ou vincendos da empresa para posterior transmissão do PER/DCOMP via internet ou protocolo via formulário na RFB.",
            fullWidth: true,
          },
          {
            text: "Obrigações Acessórias: Orientação e suporte técnico necessário ao cumprimento das obrigações acessórias da empresa (DCTF, DACON, DIPJ, GIA/ICMS).",
            fullWidth: true,
          },
          {
            text: "Extinção dos Créditos: Acompanhamento do processo administrativo, com prestação de todos os esclarecimentos necessários até a homologação pela RFB.",
            fullWidth: true,
          },
        ],
      },
      {
        title: "Pontos a serem Analisados",
        items: [
          { text: "IPI - Crédito de 50% nas aquisições de comerciantes atacadistas.", preferredColumn: "left" },
          { text: "Benefícios fiscais específicos que não estejam sendo aproveitado.", preferredColumn: "left" },
          { text: "Saldo Negativo de IRPJ e CSSL (Apuração estimativa mensal).", preferredColumn: "left" },
          { text: "Pagamento indevido a maior de IRPJ e CSLL.", preferredColumn: "left" },
          { text: "PIS/COFINS - Receitas destinadas a terceiros.", preferredColumn: "left" },
          { text: "PIS/COFINS - Ampliação da base de cálculo.", preferredColumn: "left" },
          { text: "PIS/COFINS - Recuperação de Tributos.", preferredColumn: "left" },
          { text: "PIS/COFINS - Não Cumulativo.", preferredColumn: "left" },
          {
            text: "IPI - Lei 9.363/96 vendas para o exterior e Zona Franca de Manaus (Lucro Presumido).",
            preferredColumn: "right",
          },
          { text: "ICMS - Ativo Permanente Lei Complementar 87/96 e 102/00 (produção).", preferredColumn: "right" },
          { text: "ICMS - Estorno de crédito em virtude de saída com redução da BC.", preferredColumn: "right" },
          { text: "ICMS - Contratos de Reserva de Demanda.", preferredColumn: "right" },
          { text: "ICMS e IPI - Produtos Intermediários.", preferredColumn: "right" },
          { text: "ICMS e IPI - Bonificação.", preferredColumn: "right" },
          { text: "ICMS - Partes e Peças.", preferredColumn: "right" },
          { text: "Outros (após análise).", preferredColumn: "right" },
        ],
      },
    ],
    image: createLocalResponsiveImage(
      "/images/compensacao_imposto.png",
      "Análise financeira em tela com relatórios corporativos.",
    ),
  },
];

export const companyContact = {
  addressLines: [
    "Rua Clauce de Souza Lima, 74",
    "Centro - Vila Augusta",
    "Guarulhos/SP",
    "CEP 07025-171",
  ],
  phones: ["(11) 2937-4916", "(11) 2937-0016"],
  email: "contato@consultassessoria.com.br",
};

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/consultassessoria/" },
  { label: "Instagram", url: "https://www.instagram.com/consultassessoria.oficial/" },
];
