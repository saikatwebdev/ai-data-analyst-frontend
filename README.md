# AI Data Analyst – Frontend

React dashboard for the AI Data Analyst and Business Intelligence agent. Upload a
CSV or Excel file to see an automatic analysis (row and column counts, data
quality, outliers, numerical statistics, category distribution), then ask the AI
analyst questions about your data in the chat.

It talks to the FastAPI backend in the
[ai-data-analyst-backend](https://github.com/saikatwebdev/ai-data-analyst-backend) repo,
so start that first.

## Stack

- React 19 + Vite
- Axios for API calls
- Recharts for charts
- lucide-react for icons

## Run it

You need Node.js 20+ and the backend running on http://localhost:8000.

```bash
# 1. Install dependencies
npm install

# 2. Optional: point at a different backend
cp .env.example .env
# then edit VITE_API_URL in .env

# 3. Start the dev server on http://localhost:5173
npm run dev
```

Other scripts:

- `npm run build` builds for production into `dist/`
- `npm run preview` serves the production build
- `npm run lint` runs ESLint

## How it works

- `src/pages/Dashboard.jsx` holds the page. After an upload it remembers the
  dataset id in the browser, so a page reload reopens the same dataset.
- `src/services/api.js` calls the backend: `POST /datasets/upload`,
  `GET /datasets/{id}` and `POST /chat/`.
- `src/components/ChatPanel.jsx` is the AI analyst chat. It sends the earlier
  messages with each question, so follow-up questions work.
- "Upload New Dataset" in the header starts over with another file.

If the page says it can't reach the backend, check that the backend is running
and that its `FRONTEND_ORIGINS` setting includes the address you opened the app at.
