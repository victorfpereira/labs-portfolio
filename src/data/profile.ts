export const profile = {
  name: 'Victor Freire',
  fullName: 'Victor F. de M. G. Pereira',
  role: 'Engenheiro de Software Sênior',
  location: 'Manaus, AM',
  email: 'victor.desenvolvedor@gmail.com',
  linkedin: 'https://linkedin.com/in/developervf',
  github: 'https://github.com/victorfpereira',
  cvPath: '/cv/Victor_Freire_Dev_Java_2026.pdf',
  summary:
    'Sou engenheiro de software sênior, com mais de 10 anos em Java e Spring Boot. Também mexo em Angular, React, Node.js e TypeScript quando o produto pede. Já passei por sistema financeiro de alta disponibilidade, P&D e chão de fábrica. No dia a dia trabalho com monólito, microsserviço, API-first, mensageria, segurança e observabilidade. Os labs deste site são o lugar em que eu registro o que estou estudando.',
  skills: [
    {
      group: 'Back-end',
      items: ['Java 8, 11, 17, 21+', 'Spring Boot', 'Spring Security', 'Spring Batch', 'JPA / Hibernate'],
    },
    {
      group: 'Arquitetura',
      items: ['Microsserviços', 'API-first', 'API Gateway', 'BFF', 'SAGA', 'DDD', 'Event Driven Architecture'],
    },
    {
      group: 'Qualidade',
      items: ['JUnit', 'Mockito', 'OpenAPI', 'JWT', 'Grafana', 'Prometheus'],
    },
    {
      group: 'Dados e plataforma',
      items: ['PostgreSQL', 'SQL Server', 'Redis', 'Docker', 'Jenkins', 'GitHub Actions'],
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
