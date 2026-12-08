# indrava-quickstart-nextjs

A small Next.js (App Router) page that composes and schedules a post through the
[Indrava](https://indrava.net) API with a server action. The API key stays on the server:
`lib/indrava.ts` imports `server-only`, so the build fails if client code imports it.

## Run

```sh
git clone https://github.com/IndravaPosting/indrava-quickstart-nextjs
cd indrava-quickstart-nextjs
npm install
cp .env.example .env.local      # then set INDRAVA_API_KEY (app.indrava.net > Developers)
npm run dev                     # http://localhost:3000
```

Pick a channel, write the text, choose a time and save. With no time the post is saved as a
draft.

## Deploy

Any Next.js host works (Vercel, Netlify, Cloudflare, a Node server with `npm run build &&
npm start`). Set `INDRAVA_API_KEY` as a server-side environment variable in the host, never as
`NEXT_PUBLIC_...`. Put your own sign-in in front of the page before you expose it: anyone who
can load it can post to your channels.

## Auth

Create an API key under **Developers** in the app. Scopes: `channels:read` to list channels,
`posts:write` for drafts, `posts:publish` to schedule. `INDRAVA_BASE_URL` overrides
`https://api.indrava.net`.

## Code

- `app/page.tsx` loads channels on the server.
- `app/form.tsx` is the client form (`useActionState`).
- `app/actions.ts` is the server action that calls `posts.save`.
- `lib/indrava.ts` builds the client from the environment.

## More

- Docs: https://indrava.forumulate.com
- Other starters and recipes: [indrava-examples](https://github.com/IndravaPosting/indrava-examples)

MIT licensed.
