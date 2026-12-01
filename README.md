# LostLink Dashboard

## Run the project

Run MongoDB first. Install dependencies and run the API in a terminal:

```sh
cd backend
npm install
npm start
```

In a second terminal, install and start the frontend:

```sh
cd frontend
npm install
npm run dev
```

The Express API listens on port `3000`. Reports are stored in the `lostlink`
MongoDB database and can be created from **Report an Item**, browsed under
**Lost Items** and **Found Items**, and edited or deleted under **My Reports**.
See [the backend README](../backend/README.md) for Postman requests.

## API configuration

The Axios client allows only the domains listed in `VITE_API_ALLOWED_DOMAINS`.
By default, it allows `localhost` and `127.0.0.1` for the local API. Set
`VITE_API_BASE_URL` to the API origin and `VITE_API_ALLOWED_DOMAINS` to a
comma-separated list of trusted hostnames when using a different API.

Set `FRONTEND_ORIGIN` on the server if the frontend is served from an origin
other than `http://localhost:5173`.
