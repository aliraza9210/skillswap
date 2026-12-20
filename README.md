# SkillSwap

SkillSwap is a skill exchange web app. You add a skill you can teach and a skill you want to learn. SkillSwap looks for someone who wants yours and can teach theirs. You agree on sessions and teach each other.

Example: Ali teaches web development. Sara teaches app development. They swap eight sessions each, with no fees and no payment between them.

Built with React, TypeScript, Node.js, Express and MongoDB.

## What works

- Register and login with email and password, with refresh tokens in cookies
- Profiles with skills you teach and skills you want to learn
- Discover people and see how well your skills match theirs
- Send a proposal, accept or reject it, then create an agreement from it
- Schedule sessions and track progress on an agreement
- Chat between matched users, with notifications
- Reviews after an exchange, and an admin area for users, skills and reports
- Lectures and shared resources inside an agreement, when uploads are configured

Verified by automated API tests: registration, login, duplicate and weak password rejection, proposal creation, proposal acceptance, agreement creation and acceptance. Run them with `npm test` in `server/`. The tests use an in-memory MongoDB, so you do not need a database running for them.

## Run it locally

You need Node.js 20 or newer and a MongoDB database. A free MongoDB Atlas cluster works, or run MongoDB on your own machine.

Backend:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Edit `server/.env` before starting: set `MONGODB_URI` to your database and replace both JWT secrets with long random values of your own. Never commit `.env`.

Frontend, in a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The API runs on http://localhost:5000, and http://localhost:5000/health should answer with `"status": "ok"`.

Optional seed data:

```bash
cd server
npm run seed
```

The seed script creates demo users in your own database. Their passwords are set in the seed script, so change them before using the data anywhere public, and never publish them in this README.

## Optional services

The app runs without these. Only the related feature is unavailable, with a clear error instead of a crash.

| Service | Used for | Variables in `server/.env` |
| --- | --- | --- |
| Cloudinary | Lecture videos, resource files, avatars | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| SMTP | Verification and notification emails | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` |
| Zoom | Automatic Zoom meeting links | `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`, `ZOOM_REDIRECT_URI` |
| Google | Google Meet and Calendar links | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |

Sessions can always use a manual meeting link, so Zoom and Google are conveniences, not requirements.

## Project layout

```text
client/   React + Vite + TypeScript frontend
server/   Express + TypeScript API, Socket.IO chat, Mongoose models
docs/     Presentation material
```

## Tests and builds

```bash
cd server && npm test && npm run build
cd client && npm run build
```

## License

MIT. See [LICENSE](LICENSE).

## Built by

Muhammad Ali, SQA Engineer and Web Developer, Lahore.
Portfolio: https://muhammadalideveloper.netlify.app/
