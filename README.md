# Portfólio — Victor Freire

Site estático em [Docusaurus](https://docusaurus.io/) com o perfil profissional e o catálogo automático dos repositórios públicos `*-lab` da conta [victorfpereira](https://github.com/victorfpereira).

**URL:** https://victorfpereira.github.io/labs-portfolio/

A home apresenta a trajetória. A rota `/labs` lista os laboratórios. O currículo em PDF fica em `static/cv/`.

## Desenvolvimento local

```bash
npm install
npm start
```

## Build

```bash
npm run build
npm run serve
```

No CI, `GITHUB_TOKEN` é usado para a API do GitHub. Localmente a request anônima costuma bastar.

## Regra de inclusão

Todo repositório **público** cujo nome termina com `-lab` entra no portfólio no próximo build (push em `main` ou cron diário).
