import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Victor Freire',
  tagline: 'Engenheiro de Software Sênior',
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
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Victor Freire',
      logo: {
        alt: 'Victor Freire',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/',
          label: 'Sobre',
          position: 'left',
          activeBaseRegex: '^(?:/labs-portfolio)?/?$',
        },
        {
          to: '/labs',
          label: 'Labs',
          position: 'left',
        },
        {
          href: 'https://linkedin.com/in/developervf',
          label: 'LinkedIn',
          position: 'right',
        },
        {
          href: 'https://github.com/victorfpereira',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Portfólio',
          items: [
            {
              label: 'Sobre',
              to: '/',
            },
            {
              label: 'Labs',
              to: '/labs',
            },
            {
              label: 'Como funciona',
              to: '/docs/como-funciona',
            },
          ],
        },
        {
          title: 'Contato',
          items: [
            {
              label: 'LinkedIn',
              href: 'https://linkedin.com/in/developervf',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/victorfpereira',
            },
            {
              label: 'E-mail',
              href: 'mailto:victor.desenvolvedor@gmail.com',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Victor Freire. Labs públicos de estudo em Java, mensageria e arquitetura.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
