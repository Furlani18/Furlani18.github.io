/* =========================================================
   CONFIGURAÇÃO PESSOAL
   Edite aqui seus dados — o site inteiro usa estas informações.
   ========================================================= */

const CONFIG = {
  email: "furlanigabriel49@gmail.com",
  github: "https://github.com/Furlani18",
  linkedin: "https://www.linkedin.com/in/gabriel-furlani-72727a30b/",

  // Coloque o PDF na pasta do portfólio com este nome ("" esconde o botão)
  curriculo: "Curriculo_Gabriel_Furlani_3.pdf",

  // Formulário de contato:
  // 1. Crie uma conta grátis em https://formspree.io e um novo form
  // 2. Cole aqui o endpoint (ex: "https://formspree.io/f/abcdwxyz")
  // Vazio = o formulário abre o app de e-mail do visitante já preenchido
  formspree: "",

  // Contador de visitas (GoatCounter — grátis e sem cookies):
  // 1. Crie uma conta em https://www.goatcounter.com/signup
  // 2. Escolha um código (ex: "furlani") e cole aqui
  // 3. Veja as visitas em https://SEU-CODIGO.goatcounter.com
  goatcounter: "",

  // WhatsApp: só números, com DDI e DDD (ex: "5516999998888"). "" esconde o botão
  whatsapp: "5516997709612"
};

/* ---------- Recomendações (depoimentos) ----------
   Peça para professores, colegas ou clientes (dá pra pedir pelo LinkedIn).
   Enquanto a lista estiver vazia, a seção fica escondida.
   Exemplo de item:
   {
     nome: "Maria Silva",
     cargo: { pt: "Professora de Banco de Dados", en: "Database professor" },
     texto: { pt: "O Gabriel ...", en: "Gabriel ..." },
     link: "https://linkedin.com/in/..."   // opcional
   }
*/
const RECOMENDACOES = [];

/* ---------- Trajetória (linha do tempo) ----------
   - periodo: texto livre (ex: "2025.1")
   - projetos: ids de projetos.js (viram atalhos clicáveis)
   - atual: true destaca o item como "agora"
*/
const TRAJETORIA = [
  {
    periodo: "2025.1",
    titulo: { pt: "Início em ADS", en: "Started my degree" },
    texto: {
      pt: "Entrei em Análise e Desenvolvimento de Sistemas e comecei pelos fundamentos: lógica, HTML, CSS e os primeiros passos com PHP e MySQL.",
      en: "Started my Systems Analysis and Development degree with the fundamentals: logic, HTML, CSS and my first steps with PHP and MySQL."
    },
    projetos: []
  },
  {
    periodo: "2025.2",
    titulo: { pt: "Banco de dados e CRUDs", en: "Databases and CRUDs" },
    texto: {
      pt: "Aprofundei em modelagem relacional e SQL, construindo sistemas completos de cadastro — inclusive em grupo.",
      en: "Went deeper into relational modeling and SQL, building complete CRUD systems — including team projects."
    },
    projetos: ["mini-php", "autovenda"]
  },
  {
    periodo: "2026.1",
    titulo: { pt: "Sistemas de verdade", en: "Real-world systems" },
    texto: {
      pt: "Primeiros sistemas com regras de negócio, perfis de acesso e deploy: gestão de canis, help desk, concessionária e gestão escolar.",
      en: "First systems with business rules, access roles and deployment: kennel management, help desk, car dealership and school management."
    },
    projetos: ["canigest", "gesistec", "autoelite", "regime-escolar"]
  },
  {
    periodo: "2026.2",
    atual: true,
    titulo: { pt: "Agora", en: "Now" },
    texto: {
      pt: "Trabalhando como Desenvolvedor Júnior na Gesistec com Oracle APEX e PL/SQL, evoluindo o Mini Sistema até virar uma gestão completa com loja online e o FUTSTATS para a Copa 2026 e 10 campeonatos. Em paralelo, estudando React com TypeScript, Node.js e tempo real com Socket.io.",
      en: "Working as a Junior Developer at Gesistec with Oracle APEX and PL/SQL, growing the Mini Sistema into a full management app with an online store, and FUTSTATS into a site for the 2026 World Cup and 10 competitions. Alongside that, studying React with TypeScript, Node.js and real-time with Socket.io."
    },
    projetos: ["mini-php", "futstats", "draft-brasileirao"]
  }
];
