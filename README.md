# Full Stack Auth Template

Simple reusable starter with:

- Backend: Express + raw MySQL + sessions
- Client: Vite + React + Tailwind
- Auth: register, login, session check, protected dashboard, logout

## Database

Run this first:

```bash
cd backend
mysql -u root -p < src/config/schema.sql
```

## Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Client

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## User Table

```sql
CREATE TABLE users (
    UserId INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(100) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL
);
```
