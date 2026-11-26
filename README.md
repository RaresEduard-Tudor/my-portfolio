# Rares Tudor — Portfolio

> Live: [rarestudor.com](https://rarestudor.com)

Personal portfolio and printable CV. Editorial "spec sheet" design: paper and graphite themes, one accent color, project rows with GitHub README previews.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, standalone output) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, CSS variables |
| Fonts | Schibsted Grotesk, JetBrains Mono (`next/font`) |
| Markdown | react-markdown |
| Hosting | Self-hosted: Docker Compose on Ubuntu, behind a Cloudflare Tunnel |

## Features

- **Project index**: numbered rows with stack and repo/live links; the title opens the project's README in a side drawer (fetched live from GitHub)
- **Stack table**: skills as a key/value spec sheet
- **Light/dark theme**: follows the OS by default, manual toggle saved in localStorage, no flash on load
- **Accessible**: keyboard-friendly drawer (focus trap, Escape, focus return), reduced-motion support, WCAG AA text contrast
- **`/cv`**: printable A4 CV

## Project structure

```
src/
├── app/
│   ├── globals.css        # theme tokens, README prose styles, CV print styles
│   ├── layout.tsx         # fonts, theme init script, ThemeProvider
│   ├── page.tsx           # page composition + footer
│   └── cv/page.tsx        # printable CV
└── components/
    ├── Navbar.tsx         # header, nav, theme toggle
    ├── Hero.tsx           # intro + live deployments
    ├── Projects.tsx       # project data + rows
    ├── ProjectDrawer.tsx  # README side drawer
    ├── Stack.tsx          # skills table
    ├── Contact.tsx        # links
    ├── SectionHeader.tsx  # numbered section header
    └── ThemeProvider.tsx  # theme context + toggle
```

## Local development

```bash
npm install
npm run dev    # localhost:3000
```

## Deploy

On the server:

```bash
cd ~/projects/my-portfolio
git pull
docker compose build --pull && docker compose up -d --force-recreate
```

See [GUIDELINES.md](GUIDELINES.md) for adding projects and design rules.
