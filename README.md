# Week 2 Node and Express API

BeTechified Backend Development assignment by Ezekiel Ogunniwa.

## Run locally

Use Node.js 22 or newer. Install dependencies with `npm install`. Copy
`.env.example` to `.env` to configure the port, then run `npm start`.
The fallback port is 3000. Visit http://localhost:3000 in a browser for the
static HTML page.

## Try the API

```sh
curl http://localhost:3000/
curl -H 'Accept: text/html' http://localhost:3000/
curl -H 'Content-Type: application/json' -d '{"name":"Ada","email":"ada@example.com"}' http://localhost:3000/user
curl http://localhost:3000/user/42
curl -i -H 'Content-Type: application/json' -d '{"name":"Ada"}' http://localhost:3000/user
curl -i -H 'Content-Type: application/json' -d '{' http://localhost:3000/user
```

| Request | Expected result |
| --- | --- |
| `GET /` | `200` with `My Week 2 API!` |
| `GET /` with `Accept: text/html` | `200` with the static page |
| `POST /user` with a name and email | `200` with `Hello, Ada!` for the sample above |
| `GET /user/42` | `200` with `User 42 profile` |
| `POST /user` with missing fields or malformed JSON | `400` with a JSON error |

The request logger prints the HTTP method, path and status code. The user
routes demonstrate request handling and use no database.
