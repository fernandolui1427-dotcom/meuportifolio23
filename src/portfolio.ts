export type ProjectKey = "stc" | "granorte";

export interface Project {
  key: ProjectKey;
  title: string;
  client: string;
  shortDesc: string;
  problem: string;
  description: string;
  stack: string[];
  steps: { label: string; text: string }[];
}

export const PROJECTS: Project[] = [
  {
    key: "stc",
    title: "Sistema de Cadastro de Dados Sensíveis",
    client: "STC — Secretaria de Transparência e Controle",
    shortDesc: "Prototipação de interface para cadastro seguro de informações institucionais.",
    problem:
      "A STC precisava de uma solução para registrar e organizar dados sensíveis de forma estruturada, com fluxo de navegação claro e controle de acesso por tipo de usuário. O processo anterior era manual e suscetível a inconsistências no preenchimento.",
    description:
      "O projeto envolveu o levantamento de requisitos junto à equipe da secretaria, seguido da prototipação completa das telas de cadastro, edição e visualização de registros. O foco foi criar uma interface que reduzisse erros de entrada e tornasse o fluxo de trabalho mais previsível para os usuários internos.",
    stack: ["Figma", "HTML", "CSS", "JavaScript"],
    steps: [
      {
        label: "Levantamento de requisitos",
        text: "Reuniões com a equipe da STC para mapear os tipos de dados gerenciados, os perfis de usuário envolvidos e os pontos de falha do processo existente.",
      },
      {
        label: "Arquitetura da informação",
        text: "Definição da estrutura de navegação e dos formulários, priorizando campos obrigatórios e validações críticas para garantir a integridade dos registros.",
      },
      {
        label: "Prototipação de baixa fidelidade",
        text: "Esboços de wireframes cobrindo os fluxos principais: cadastro de novo registro, consulta, edição e exportação.",
      },
      {
        label: "Prototipação de alta fidelidade",
        text: "Desenvolvimento do protótipo interativo com componentes visuais definidos, estados de formulário, mensagens de validação e feedback visual.",
      },
      {
        label: "Validação e ajustes",
        text: "Apresentação do protótipo aos usuários finais e incorporação do feedback nas versões seguintes.",
      },
    ],
  },
  {
    key: "granorte",
    title: "Sistema de Leitura Visual",
    client: "Granorte",
    shortDesc: "Prototipação de solução para reconhecimento e leitura automatizada de imagens.",
    problem:
      "A Granorte buscava automatizar a leitura de informações em imagens de documentos e registros físicos, eliminando a entrada manual de dados e reduzindo o tempo de processamento operacional.",
    description:
      "O projeto consistiu na prototipação de uma interface para um sistema de visão computacional capaz de identificar e extrair dados de imagens. O trabalho se concentrou no design do fluxo de upload, pré-visualização da leitura e revisão dos resultados pelo operador.",
    stack: ["Figma", "Python", "HTML", "CSS"],
    steps: [
      {
        label: "Análise do fluxo operacional",
        text: "Compreensão do processo atual da Granorte para identificar onde a automação por leitura de imagem traria maior impacto.",
      },
      {
        label: "Definição do escopo do protótipo",
        text: "Delimitação das funcionalidades a serem prototipadas: upload de imagem, pré-processamento visual, exibição dos dados extraídos e interface de correção manual.",
      },
      {
        label: "Design do fluxo de interação",
        text: "Mapeamento dos estados da interface durante o ciclo de leitura: envio, processamento, resultado e confirmação.",
      },
      {
        label: "Prototipação das telas",
        text: "Construção das telas principais com ênfase na clareza visual dos dados extraídos e nas ações disponíveis para o operador.",
      },
      {
        label: "Revisão e documentação",
        text: "Documentação das decisões de design e entrega do protótipo anotado para orientar o desenvolvimento técnico subsequente.",
      },
    ],
  },
];

export const SKILLS = [
  {
    category: "Linguagens",
    items: ["HTML", "CSS", "JavaScript", "Python", "Java"],
  },
  {
    category: "Front-end",
    items: ["React"],
  },
  {
    category: "Análise de Dados",
    items: ["Power BI", "n8n"],
  },
];
