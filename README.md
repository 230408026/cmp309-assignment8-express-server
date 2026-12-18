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

Captured with the server running on `PORT=4108` (default in code is 3000) on 18 December 2026.

### Successful JSON response — GET /api/courses

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/api/courses
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 289
ETag: W/"121-zoq0lB2HMyXN+KickaJ+qnAccMk"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":101,"title":"Introduction to Digital Media","credits":3},{"id":102,"title":"Visual Storytelling","credits":3},{"id":103,"title":"Audio and Video Production","credits":4},{"id":104,"title":"Interactive Media Design","credits":4},{"id":105,"title":"Media Ethics and Law","credits":2}]
```

### 201 response — POST /api/subscribe

```bash
$ curl.exe -sS -i --max-time 15 -X POST http://localhost:4108/api/subscribe
```

```http
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 19
ETag: W/"13-oWAPIqDXuocNexKhPYW9ayyk98c"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"subscribed":true}
```

### 403 response — GET /api/admin

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/api/admin
```

```http
HTTP/1.1 403 Forbidden
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 21
ETag: W/"15-TLNzmZqKxaTuFdX/dVWWPBu44/c"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Forbidden"}
```

### Redirect — GET /old-page (301 to /hello)

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/old-page
```

```http
HTTP/1.1 301 Moved Permanently
X-Powered-By: Express
Location: /hello
Vary: Accept
Content-Type: text/plain; charset=utf-8
Content-Length: 40
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Moved Permanently. Redirecting to /hello
```

### 404 on an /api path — GET /api/does-not-exist

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/api/does-not-exist
```

```http
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 21
ETag: W/"15-bm7tJgu8FHlq5QU+Y6gDxOGPfRc"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Not found"}
```

### 404 on a non-API path — GET /no-such-page

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/no-such-page
```

```http
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: text/plain; charset=utf-8
Content-Length: 14
ETag: W/"e-vDAjs2Bjp2gdskaBRytU+hHw1Ow"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Page not found
```

### Plain text hello — GET /hello

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/hello
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/plain; charset=utf-8
Content-Length: 37
ETag: W/"25-Mx3/4UfC+ScdQzRX0tC0BCjvLXI"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Hello from Taylan Emre Timur's server
```

### Plain text robots.txt — GET /robots.txt

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/robots.txt
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/plain; charset=utf-8
Content-Length: 44
ETag: W/"2c-JuuyAZiI8tYvP/MQI9PNEDJ1ouQ"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

User-agent: *
Disallow: /api
Crawl-delay: 1
```

### Status JSON — GET /api/status

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/api/status
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 57
ETag: W/"39-7LWyvXVbRSidT/hgCPCqZcQdgxs"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok","nodeVersion":"v25.9.0","uptimeSeconds":1}
```

### Request counter — GET /api/stats

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/api/stats
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 21
ETag: W/"15-377RHb+fs5m7JgR3meGKOe0hbQc"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"requestsServed":10}
```

### Headers echo — GET /api/headers

```bash
$ curl -i http://localhost:4108/api/headers -H "User-Agent: curl-demo/1.0" -H "Accept: application/json"
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 58
ETag: W/"3a-QyrfX1Q6jCPyCDabepuDG7C3wTY"
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"user-agent":"curl-demo/1.0","accept":"application/json"}
```

### Static page — GET /

```bash
$ curl.exe -sS -i --max-time 15 -X GET http://localhost:4108/
```

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Accept-Ranges: bytes
Cache-Control: public, max-age=0
Last-Modified: Fri, 18 Dec 2026 18:34:43 GMT
ETag: W/"7d8-1a28a6f5b06"
Content-Type: text/html; charset=utf-8
Content-Length: 2008
Date: Fri, 18 Dec 2026 18:37:11 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Digital Media Programme — Route Tester</title>
  <link rel="stylesheet" href="styles.css">
</head>
... (HTML body truncated in this README)
```


## Reasoning answers

1. **Route order.** I placed the 404 fallback above `/hello` in a test copy and called
   `GET /hello`: it answered `404 Page not found`, because Express evaluates middleware and
   routes in order and the fallback ends the response immediately. Keeping the fallback at the
   bottom lets all real routes win and catches only unmatched requests.
2. **Middleware.** With `next()` removed from the logger, a request logged its timestamp line but
   never produced a response; curl timed out after 2 seconds with zero bytes. `next()` is the
   hand-off to the next middleware or route.
3. **Status codes.** `POST /api/subscribe` creates a subscription, so `201 Created` describes
   the result precisely. A missing page returns `404 Not Found`, not `200` with an error message,
   because the request did not succeed and clients/caches must know that.
4. **Configuration.** Using `process.env.PORT` (falling back to 3000) lets a host or a developer
   pick a free port without changing source code; I used it during testing on port 4108.
5. **Dependencies.** `node_modules/` is large and platform-dependent, so Git stores only
   `package.json` and `package-lock.json`. After cloning, the teammate runs `npm install` (which
   installs the locked versions) and then `npm start`.
6. **Same origin.** Opening `index.html` directly from disk would resolve `/api/courses` to
   `file:///api/courses` and the fetch would fail. The browser's **Same-Origin Policy** blocks a
   page from reading responses from a different scheme/host/port unless CORS allows it.

## Self-study notes

- I read the Node `process` documentation and used `process.version` and `process.uptime()`
  (rounded to seconds) for `/api/status`.
- For plain-text routes I call `res.type('text/plain')` before sending, and verified with curl
  that the header is `text/plain; charset=utf-8`.
- The browser page pretty-prints JSON using `JSON.stringify(JSON.parse(raw), null, 2)` and falls
  back to raw text for non-JSON bodies.
- I resolved `public/` with `fileURLToPath(import.meta.url)` + `path.dirname` so the server does
  not depend on the directory it was launched from.

## Challenges

1. **Route ordering and the fallback.** Moving the fallback to the top proved how Express matches
   in order; Express 5 also rejects `app.get('*')`, so a final `app.use` handler is used instead.
2. **One response per route.** Every handler returns after sending; the redirect uses
   `res.redirect(301, '/hello')` and JSON routes use `res.json`.
3. **Middleware order.** Logger first, then counter, then static files and routes, so every
   request is both logged and counted.
4. **Browser page without inline JS/CSS.** External `app.js` disables buttons while fetching,
   shows status code, content type and body, and catches network errors.
