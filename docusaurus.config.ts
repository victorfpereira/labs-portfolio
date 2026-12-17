import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Labs Portfolio',
  tagline: 'Laboratórios de portfólio em Java, mensageria e arquitetura',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://victorfpereira.github.io',
  baseUrl: '/labs-portfolio/',

  organizationName: 'victorfpereira',
  projectName: 'labs-portfolio',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  plugins: ['./plugins/github-labs-plugin.ts'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/victorfpereira/labs-portfolio/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Labs Portfolio',
      logo: {
        alt: 'Labs Portfolio',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Como funciona',
        },
        {
          href: 'https://github.com/victorfpereira',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://github.com/victorfpereira/labs-portfolio',
          label: 'Código deste site',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentação',
          items: [
            {
              label: 'Como funciona',
              to: '/docs/como-funciona',
            },
          ],
        },
        {
          title: 'GitHub',
          items: [
            {
              label: 'Perfil',
              href: 'https://github.com/victorfpereira',
            },
            {
              label: 'labs-portfolio',
              href: 'https://github.com/victorfpereira/labs-portfolio',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Victor Ferreira. Construído com Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;