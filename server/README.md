# كوزينة API

Express + Mongoose for the Kouzina site. Mounted by the shared Node service at
`/api/kouzina`; it exports a plain router and never starts a server when it is
required.

```
server.js     the Express app: cors, json, mounts routes at /api/kouzina
routes.js     every endpoint (exported as a Router)
models.js     the data model: courses, instructors, enrolments, reviews, messages, subscribers
seed.js       loads content.json into MongoDB (upsert, safe to re-run)
content.json  the content, generated from assets/js/data.js
```

## Mount it

```js
const kouzina = require("./kouzina/server");   // { app, connect, disconnect }
app.use(kouzina.app);                          // serves /api/kouzina/* and /health
```

Or mount the router alone if the parent owns the connection:

```js
app.use("/api/kouzina", require("./kouzina/server/routes"));
```

## Environment

| var | what |
| --- | --- |
| `MONGODB_URI` | connection string (required) |
| `DB_NAME` | database name, defaults to `kouzina` |
| `PORT` | only for a standalone run, defaults to `4010` |
| `ADMIN_TOKEN` | enables `/admin/*`; without it those routes answer 503 |

## Endpoints

| method | path | notes |
| --- | --- | --- |
| GET | `/health` | service + db state |
| GET | `/` | route index |
| GET | `/site` | stats + categories |
| GET | `/stats` | the four home-page numbers |
| GET | `/categories` | categories that actually have published courses |
| GET | `/courses` | `?category=&level=&q=&sort=popular\|rating\|priceAsc\|priceDesc` |
| GET | `/courses/:slug` | course + instructor + approved reviews |
| GET | `/instructors` | all instructors |
| GET | `/instructors/:slug` | instructor + their courses |
| GET | `/testimonials` | learner quotes |
| GET | `/partners` | partner strip |
| POST | `/enrollments` | the main action: `{ courseSlug, name, email, phone?, coupon?, locale? }` → `201 { ok, enrollment }` |
| GET | `/enrollments/:reference?email=` | a learner looks up their own booking |
| POST | `/messages` | contact form |
| POST | `/subscribers` | newsletter |
| GET | `/admin/enrollments` | `x-admin-token`; `?status=&course=` |
| PATCH | `/admin/enrollments/:reference` | `x-admin-token`; `{ status: pending\|confirmed\|cancelled }` |

## Behaviour worth knowing

- **Enrolment is idempotent per learner and course.** A repeat POST with the
  same email and course returns `200` with `duplicate: true` and the original
  booking, so a double tap cannot create two seats. A unique index on
  `{ courseSlug, email }` enforces it in the database too.
- **References** are `KZ-XXXXXX` from a crypto source, retried on collision.
- **Validation** answers `400 { error: "validation_failed", fields: {...} }` with
  per-field keys (`invalid_name`, `invalid_email`, `invalid_phone`), which the
  front end maps to the inline errors under each input.
- **Throttle**: 12 enrolments, 10 messages and 20 subscriptions per IP per hour,
  in memory, answering `429` with `Retry-After`.
- **Content endpoints** answer `503 db_unavailable` rather than an empty list
  when Mongo is down, so a client can tell "nothing published" from "not ready".
- **Collections** are prefixed `kouzina_` so they can live in a shared database
  without colliding with another site.

## Data model

| collection | key fields |
| --- | --- |
| `kouzina_courses` | `slug`, `category`, `level`, bilingual `title/summary/description`, `price`, `oldPrice`, `minutes`, `rating`, `reviews`, `teacherSlug`, `learn{ar,en}`, embedded `lessons[{title{ar,en}, minutes, free}]`, `seats`, `published`, `order` |
| `kouzina_instructors` | `slug`, bilingual `name/role/bio`, `mono`, `tone`, `rating`, `students`, `specialties{ar[],en[]}` |
| `kouzina_enrollments` | `reference`, `courseSlug`, `courseTitle`, `name`, `email`, `phone`, `coupon`, `price`, `currency`, `status`, `locale` |
| `kouzina_reviews` | `courseSlug`, `name`, `rating`, `body`, `approved` |
| `kouzina_messages` | `name`, `email`, `subject`, `body`, `locale`, `status` |
| `kouzina_subscribers` | `email` (unique), `locale`, `source` |
| `kouzina_settings` | one row `key: "site"` with `stats` and `categories` |
