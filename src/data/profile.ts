export const profile = {
  name: 'Victor Freire',
  fullName: 'Victor F. de M. G. Pereira',
  role: 'Engenheiro de Software Sênior',
  location: 'Manaus, AM',
  email: 'victor.desenvolvedor@gmail.com',
  linkedin: 'https://linkedin.com/in/developervf',
  github: 'https://github.com/victorfpereira',
  years: '10+',
  intro:
    'Há mais de 10 anos desenvolvo sistemas críticos que não podem parar — de aplicações de chão de fábrica a projetos de alta disponibilidade no setor financeiro.',
  about: [
    'Sou engenheiro da computação. Minha especialidade é back-end e arquitetura com Java (17/21+) e Spring Boot. No dia a dia também uso Node.js, Angular e React. Tenho vivência em modernização de legado, microsserviços, pipelines CI/CD com Jenkins, containerização com Docker e Kubernetes, e integração via mensageria com Kafka.',
    'O que me diferencia: entrego código seguro, testável e observável — com Spring Security, JWT, JUnit, Mockito, Grafana e Prometheus — em ambientes onde erro não é opção.',
    'Antes do chão de fábrica, passei por carteira de créditos com Kafka, Spring Batch, SQL Server e Redis, liderei a arquitetura técnica de um projeto de P&D com IA e atuei como referência técnica e mentor em times ágeis.',
    'Estou aberto a conversas sobre desafios remotos como Engenheiro de Software Sênior, no back-end ou full stack. Os labs deste site registram o que estou estudando.',
  ],
  skills: [
    {
      group: 'Back-end e arquitetura',
      items: [
        'Java 11, 17, 21+',
        'Spring Boot',
        'Spring Batch',
        'Spring Security',
        'Microsserviços',
        'APIs REST',
      ],
    },
    {
      group: 'Front-end',
      items: ['Angular', 'React', 'Node.js'],
    },
    {
      group: 'Cloud e DevOps',
      items: ['Docker', 'Kubernetes', 'Jenkins (CI/CD)'],
    },
    {
      group: 'Bancos de dados',
      items: ['PostgreSQL', 'SQL Server', 'Redis'],
    },
    {
      group: 'Segurança, mensageria e qualidade',
      items: [
        'JWT',
        'Apache Kafka',
        'JUnit',
        'Mockito',
        'SonarQube',
        'Grafana',
        'Prometheus',
      ],
    },
  ],
  experience: [
    {
      company: 'Tellescom',
      role: 'Analista de Sistemas',
      period: '04/2025 – atual',
      place: 'Manaus, AM',
      highlights: [
        'APIs e sistemas de chão de fábrica com Java 21+, Spring Boot e Node.js.',
        'Segurança com Spring Security e JWT; observabilidade com Grafana e Prometheus.',
        'Modernização de legado com Docker, Clean Code e redução de débito técnico.',
      ],
    },
    {
      company: 'Datum',
      role: 'Desenvolvedor de Software — cliente financeiro',
      period: '10/2024 – 01/2025',
      place: 'Remoto',
      highlights: [
        'Sistema crítico em microsserviços: SAGA, SOA, API-first, DDD e API Gateway.',
        'Fluxos assíncronos com Kafka, Spring Batch e Apache Camel.',
        'Cache com Redis, tuning de SQL Server e CI/CD no Jenkins.',
      ],
    },
    {
      company: 'INOVA',
      role: 'Líder Técnico / Desenvolvedor Back-end',
      period: '02/2022 – 09/2024',
      place: 'Manaus, AM',
      highlights: [
        'Liderança técnica em P&D de alta escala para IA aplicada a CEP.',
        'Arquitetura, backlog e remoção de impedimentos com times multidisciplinares.',
      ],
    },
    {
      company: 'CITS',
      role: 'Desenvolvedor Sênior',
      period: '06/2022 – 02/2024',
      place: 'Manaus, AM',
      highlights: [
        'Back-end de múltiplos projetos com foco em performance e segurança.',
        'Code review, pair programming e mentoria de júniores e plenos.',
      ],
    },
    {
      company: 'DBC Company',
      role: 'Desenvolvedor Sênior',
      period: '09/2021 – 05/2022',
      place: 'Remoto',
      highlights: [
        'Microsserviços Java com Spring Boot, Spring Batch e Kafka.',
        'BFF com Spring Security, JWT, Grafana e Prometheus.',
      ],
    },
  ],
  earlier:
    'Entre 2011 e 2021: modernização de PDV para microsserviços no Grupo PMZ, BPM com Java/Hibernate na Arko, e desenvolvimento back-end e mobile (Java, PHP, Android).',
  education: [
    'Bacharelado em Engenharia da Computação — UNINORTE (2019)',
    'Tecnólogo em Redes de Computadores — UNESA (2005)',
  ],
  languages: ['Inglês intermediário (B1)', 'Espanhol iniciante (A1)'],
} as const;
