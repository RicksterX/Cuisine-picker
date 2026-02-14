# Cuisine Picker

Small React + Vite app that helps you randomly choose a cuisine to eat. Includes a spinning-wheel UI, ability to add/remove cuisines (name + image URL), and a minimal Express server to persist cuisines in SQLite.

Quick start

1. Install dependencies

```bash
cd "/Users/ricksterx/Vibe Coding Projects/cuisine-picker"
npm install
```

2. Start server (in one terminal)

```bash
npm run start-server
```

3. Start frontend dev server (in another terminal)

```bash
npm run dev
```

Environment

- See `.env.example` for optional `UNSPLASH_ACCESS_KEY`. If not provided, image search proxy returns sample results.

Notes

- The app defaults to local persistence using SQLite in the `server/` folder.
- For production, provide a real image API key (Unsplash or Pexels) and host the server behind a proper host.

Deploy (Quick - single URL)

1) Build the frontend and start the server locally to verify:

```bash
cd "/Users/ricksterx/Vibe Coding Projects/cuisine-picker"
npm install
npm run build
npm start
```

This builds the Vite frontend into `dist/` and the Express server will serve `dist/index.html` and the `/api` endpoints from one process.

2) Deploy to Render (recommended quick deploy):

- Push your repo to GitHub.
- In Render, create a new **Web Service**, connect the GitHub repo, and set these values:
	- Build Command: `npm run build`
	- Start Command: `npm start`
	- Environment: `Node 18+` (or default)
- Add any needed environment variables (for example `UNSPLASH_ACCESS_KEY`) in Render's dashboard.

Render will run the build, then start your server which serves both frontend and API at a single public URL you can share.

Alternative quick share: use `ngrok` to expose the single server after running `npm start`:

```bash
# after npm start (server on port 3333)
ngrok http 3333
```

Copy the HTTPS URL from ngrok and share it for a temporary demo.
