# Prompt Shelf

Private prompt library for Clear Brand Studio. Tap a card, copy the prompt, paste it into Grok Bot, Claude, Antigravity, or an image/video tool. Change the words in `[square brackets]`.

The site is published with GitHub Pages: https://clearbrandstudio.github.io/prompt-shelf/

Prompts live in `src/data/catalog.ts`. The page is `src/components/shelf.tsx`.

```bash
npm install
npm run dev
```

Add a prompt on the page, then use **Save for Git** to download markdown, or edit `catalog.ts` and commit. A push to `main` publishes the site.
