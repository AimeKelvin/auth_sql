# Auth Template Backend

Express + raw MySQL + session authentication.

## Setup

```bash
npm install
cp .env.example .env
```

Create database and users table:

```bash
mysql -u root -p < src/config/schema.sql
```

Start dev server:

```bash
npm run dev
```

## Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
