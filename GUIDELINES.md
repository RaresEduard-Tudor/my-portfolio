# Portfolio Guidelines

Reference for maintaining and extending this project.

---

## Deployment

Self-hosted on `rares-server` (Docker Compose, `127.0.0.1:3300`), published through a Cloudflare Tunnel as rarestudor.com.

```bash
cd ~/projects/my-portfolio
git pull
docker compose build --pull && docker compose up -d --force-recreate
```

---

## Design rules

The visual spec is "engineering spec sheet": paper/graphite themes, one orange signal accent, Schibsted Grotesk + JetBrains Mono, hairline rules, numbered mono section headers, project rows instead of cards. Do not add gradients, glows, pill badges, emoji, card shadows or scroll-reveal animations.

---

## Adding or updating a project

Edit the `PROJECTS` array in `src/components/Projects.tsx`:

```ts
{
  index: "06",
  title: "Project Name",
  description: "One sentence: what it does and how.",
  stack: ["Tech1", "Tech2"],          // shown as plain mono text
  repoUrl: "https://github.com/RaresEduard-Tudor/...", // omit for private/NDA work
  privateNote: "private repo",         // shown instead of the repo link when repoUrl is omitted
  liveUrl: "https://...",             // optional
  flagship: true,                      // optional, one project only
  facts: ["...", "..."],               // optional, shown for the flagship
}
```

Update the count in the `SectionHeader` meta text ("05 Projects") to match.

## Stack section

Edit `SPEC_ROWS` in `src/components/Stack.tsx` (key/value rows) and the "07 Domains" meta text.

---

## Theme

CSS variables in `src/app/globals.css`: `--bg`, `--bg-raised`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--rule-strong`, `--signal`. Light is `:root`/`[data-theme="light"]`, dark is `[data-theme="dark"]`.

The inline script in `src/app/layout.tsx` sets `data-theme` before paint (from `localStorage.theme`, else the OS preference). `ThemeProvider` handles the toggle.

---

## README drawer

Clicking a project title opens `ProjectDrawer`, which fetches `README.md` from `raw.githubusercontent.com` (`main`, then `master`). If both fail, it links to the repo. Markdown styles are `.prose-custom` in `globals.css`.

---

## Key files

| File | What to change |
| --- | --- |
| `src/components/Projects.tsx` | Projects |
| `src/components/Stack.tsx` | Skills table |
| `src/components/Hero.tsx` | Intro text, live deployment list |
| `src/components/Contact.tsx` | GitHub, LinkedIn, CV links |
| `src/app/globals.css` | Theme tokens, markdown prose, CV print styles |
| `src/app/cv/page.tsx` | Printable CV |
