# garrettevridge.com

Personal site for data projects and writing. Built with Astro and Observable Plot, deployed to
GitHub Pages.

## Run it

```bash
pnpm dev
```

```bash
pnpm build
```

## Add content

- **Writing:** add a Markdown file to `src/content/writing/`. The file name becomes the address.
- **Project:** add an `.mdx` file to `src/content/projects/`. Put its data as JSON in `src/data/`
  and describe the lead chart in the `chart` block at the top of the file. See
  `sample-project.mdx`.
- **About:** edit `src/pages/about.astro`.
- Set `draft: true` in a file's header to keep it off the published site.

Colors, type, and spacing live in `src/styles/global.css`.
