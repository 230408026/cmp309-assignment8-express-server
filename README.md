# Assignment 8 — Digital Media Programme Information Server (Taylan)

**Student:** Taylan Emre Timur (230408026@st.biruni.edu.tr)

## Installation and run

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # node --watch server.js
```

`PORT` can be overridden from the environment (for example `$env:PORT=4108; npm start`). The
server uses `import.meta.url` to locate `public/`, so it works from any working directory.

## Project layout

```
assignment8/
├── public/
│   ├── index.html    Digital Media programme introduction + one button per route
│   ├── styles.css    External stylesheet
│   └── app.js        External script using fetch() with relative URLs
├── server.js         Express 5 app, middleware, routes and 404 fallback
├── package.json      ES modules, express dependency, start/dev scripts
├── package-lock.json
├── .gitignore
└── README.md
```

## Routes

- `GET /` — static `public/index.html`
- `GET /hello` — plain-text greeting containing my name
- `GET /robots.txt` — plain-text crawler rules with `Content-Type: text/plain`
- `GET /old-page` — `301` redirect to `/hello`
- `GET /api/courses` — JSON array of five fictional Digital Media courses (`id`, `title`, `credits`)
- `GET /api/status` — `{ status, nodeVersion, uptimeSeconds }` from the live `process`
- `GET /api/headers` — echoes the request's `User-Agent` and `Accept` headers
- `POST /api/subscribe` — `201 {"subscribed":true}`
- `GET /api/admin` — `403 {"error":"Forbidden"}`
- `GET /api/stats` — `{"requestsServed": number}`
- anything else — JSON `404 {"error":"Not found"}` under `/api`, plain-text 404 otherwise

## Middleware and counting

`logRequest` runs first and prints an ISO timestamp, method and URL for every request. The
`countRequest` middleware runs next and increments `servedRequests` for **all** requests that
reach Express, including static files, API calls, redirects and 404 responses; `/api/stats`
therefore also counts the stats call itself. Both middlewares call `next()` and are registered
before `express.static` and the routes, so no request can bypass them.

## Testing evidence (curl --include)

Curl captures and answers are added in the next commit.
