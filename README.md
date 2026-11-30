# LostLink Dashboard

## Run the project

Install dependencies and run the frontend and API in separate terminals:

```sh
npm install
npm run server
```

In a second terminal, start the frontend:

```sh
npm run dev
```

The Express API listens on port `3000` and provides `GET /api/health`.

## API configuration

The Axios client allows only the domains listed in `VITE_API_ALLOWED_DOMAINS`.
By default, it allows `localhost` and `127.0.0.1` for the local API. Set
`VITE_API_BASE_URL` to the API origin and `VITE_API_ALLOWED_DOMAINS` to a
comma-separated list of trusted hostnames when using a different API.

Set `FRONTEND_ORIGIN` on the server if the frontend is served from an origin
other than `http://localhost:5173`.
