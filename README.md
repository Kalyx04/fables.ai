# Fables.ai

Fables.ai is a web platform for discovering and reading serialized fiction, and for writing and publishing stories chapter by chapter. It includes a React based reader and writing interface backed by an Express REST API and MongoDB.

## Features

- Browse fiction and view story details.
- Read published chapters.
- Register and sign in with token based authentication.
- Create and manage stories and chapters, save drafts, and publish chapters.
- View writer profiles and edit profile settings.
- Rich text chapter editing powered by Tiptap.
- Demo stories and a demo writer are seeded when the database is empty.

## Tech stack

- **Frontend:** React 19, Vite, React Router, Tiptap
- **Backend:** Node.js, Express, Mongoose, JSON Web Tokens
- **Database:** MongoDB

## Requirements

- Node.js and npm
- MongoDB, running locally or available through a MongoDB connection URI

## Getting started

1. Start MongoDB. The default connection is `mongodb://localhost:27017/fables_db`.
2. Configure the server environment (see below).
3. Install and start the backend in one terminal:

   ```sh
   cd server
   npm install
   npm run dev
   ```

4. Install and start the frontend in another terminal:

   ```sh
   cd client
   npm install
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000). Vite proxies `/api` requests to the backend at `http://localhost:5000`.

The backend exposes a health check at `http://localhost:5000/api/health`.

## Configuration

Create `server/.env` as needed:

```env
MONGODB_URI=mongodb://localhost:27017/fables_db
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

All values are optional for local development: the server defaults to the MongoDB URI and port shown above, and has a development JWT secret fallback. Set a private `JWT_SECRET` for any non local deployment. Keep `.env` files out of version control.

## Demo account

When the database has no users, the server seeds a demo writer and sample fiction:

- Email: `author@fables.ai`
- Password: `password123`

Use this account for local exploration. Change or remove demo credentials before deploying the application.

## Project structure

```text
client/   React and Vite application
  src/    pages, components, contexts, and API client
server/   Express API
  config/ MongoDB connection
  controllers/
  middleware/
  models/
  routes/
```

## Available scripts

| Directory | Command | Description |
| --- | --- | --- |
| `client` | `npm run dev` | Start the Vite development server on port 3000 |
| `client` | `npm run build` | Build the frontend into `client/dist` |
| `client` | `npm run preview` | Preview the production frontend build |
| `server` | `npm run dev` | Start the API with Node watch mode |
| `server` | `npm start` | Start the API |

## API overview

The API is organized under these prefixes:

- `/api/auth` — registration, login, and current user
- `/api/fictions` — browse and manage fiction
- `/api/chapters` — read and manage chapters and drafts
- `/api/users` — profiles and author fiction
- `/api/health` — server health status

Authenticated endpoints accept a bearer token in the `Authorization` header.
