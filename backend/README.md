# LostLink Backend

## Run the server

Run MongoDB locally, then install the backend dependencies and start the API:

```sh
npm install
npm start
```

By default, the server connects to `mongodb://127.0.0.1:27017/lostlink` and
listens on port `3000`. Set `MONGODB_URI`, `PORT`, or `FRONTEND_ORIGIN` to
change these defaults.

## API routes

- Users: `POST` and `GET /api/users`; `GET`, `PUT`, and `DELETE /api/users/:id`
- Tasks: `POST` and `GET /api/tasks`; `GET`, `PUT`, and `DELETE /api/tasks/:id`

Users have a required `name` and unique `email`. Tasks have a required `title`,
optional `description`, a `completed` flag, and an optional user ID.
