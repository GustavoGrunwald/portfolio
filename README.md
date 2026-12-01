# Portfólio de Gustavo Grunwald

Site em Astro e Tailwind CSS v4, publicado no GitHub Pages:
https://gustavogrunwald.github.io/portfolio/

## Rodar no computador

```sh
npm install
npm run dev
```

Abra o endereço que aparecer no terminal, com `/portfolio` no final.

## Onde editar

- `src/data/site.ts`: e-mail, GitHub e LinkedIn
- `src/data/projetos.ts`: textos, tecnologias e links dos projetos
- `src/components/Inicio.astro`: informações abaixo do nome
- `src/components/Sobre.astro`: textos e tecnologias
- `public/projetos/`: imagens e vídeos dos projetos (atualize os caminhos em `projetos.ts`)
- `public/curriculo.pdf`: currículo

## Publicar

Cada push na branch `main` publica o site pelo GitHub Actions. Em
**Settings → Pages → Source**, deixe **GitHub Actions** selecionado.

O `base` em `astro.config.mjs` precisa ser igual ao nome do repositório.
