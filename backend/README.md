# LostLink Backend

## Run the server

Make sure MongoDB is running. Then open a terminal in the `backend` folder:

```sh
npm install
npm start
```

The server uses `mongodb://127.0.0.1:27017/lostlink` by default and listens on
port `3000`. Set `MONGODB_URI`, `PORT`, or `FRONTEND_ORIGIN` to change those
defaults.

## API routes

- Users: `POST` and `GET /api/users`; `GET`, `PUT`, and `DELETE /api/users/:id`
- Tasks: `POST` and `GET /api/tasks`; `GET`, `PUT`, and `DELETE /api/tasks/:id`
- Reports: `POST` and `GET /api/reports`; `GET`, `PUT`, and `DELETE /api/reports/:id`

Users have a required `name` and unique `email`. Tasks have a required `title`,
optional `description`, a `completed` flag, and an optional user ID.

Reports accept `itemName`, `description`, `location`, `date` (`YYYY-MM-DD`),
`type` (`Lost` or `Found`), and a 10-digit `contact`. The API trims text,
removes markup and control characters, accepts only the report fields, and
validates values before saving them in MongoDB.

## Test reports with Postman

Set the request base URL to `http://localhost:3000/api/reports` and use
`Content-Type: application/json`.

1. `POST` the base URL with a body such as:

   ```json
   {
     "itemName": "Blue Water Bottle",
     "description": "Blue bottle left near the library entrance.",
     "location": "Library",
     "date": "2026-11-26",
     "type": "Found",
     "contact": "1234567890"
   }
   ```

2. `GET` the base URL to verify the report exists.
3. Use the returned `_id` in `GET`, `PUT`, and `DELETE` requests at
   `http://localhost:3000/api/reports/<id>`. A `PUT` uses the same JSON fields.
4. `GET` the base URL again to verify that updates and deletion persisted.
