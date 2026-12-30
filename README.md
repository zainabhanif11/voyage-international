# Voyage International

Company website for Voyage International: sea, air, road and rail freight. Built from the content and original media of voyinternational.com.

## Technology

React 19, TanStack Start, Vite, TypeScript, plain CSS and Netlify Forms, hosted on Netlify.

## Run locally

Needs Node 24 (or 22.13+) and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm typecheck  # run dev or build once first
pnpm lint
```

The contact form only delivers on Netlify. Locally it shows a "not sent" message.

## Connect GitHub and deploy

1. Create an empty GitHub repository.
2. In a copy of this folder, run:

   ```bash
   git remote add github https://github.com/YOUR-ACCOUNT/YOUR-REPO.git
   git push -u github main
   ```

3. In Netlify, choose **Add new project > Import an existing project**, then GitHub and the repository. This creates a separate Netlify project; to keep the current one, link the repository in its build settings instead.
4. Build settings are read from `netlify.toml` (`vite build`, publish `dist/client`).
5. Enable form detection under **Forms** for a new Netlify project, then redeploy.

## Editing

- Phone numbers, emails and offices: `src/data/company.ts`
- Services: `src/data/services.ts`
- News: `src/data/news.ts`
- Gallery: `src/data/media.ts`
- Original downloads: `original-assets/`

## Roadmap

See [PLAN.md](PLAN.md).
