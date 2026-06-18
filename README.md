# Auth.js / NextAuth Demo Project

A complete beginner-friendly **Next.js App Router** project for teaching authentication with **Auth.js / NextAuth v5**.

The project covers:

- Credentials login with demo users
- Custom login page
- `auth.js` setup at the project root
- Auth route handlers in `app/api/auth/[...nextauth]/route.js`
- Protected dashboard/profile/settings pages
- Middleware redirects for guests
- Server-side session reading with `auth()`
- Protected API route example
- JWT/session callbacks for custom user fields like `role`

---

## Demo accounts

Use these accounts on `/login`:

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@example.com` | `student123` |
| Teacher | `teacher@example.com` | `teacher123` |

> This is a classroom demo. Passwords are stored in plain text only so students can focus on authentication flow. Real applications must use a database and hashed passwords.

---

## Getting started

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env.local
```

Generate an Auth.js secret:

```bash
npx auth secret
```

If the command does not update your `.env.local`, manually paste the generated value into:

```bash
AUTH_SECRET="your-generated-secret"
AUTH_URL="http://localhost:3000"
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## Important files

```txt
auth.js
```

Main Auth.js configuration. It exports:

- `handlers` for API routes
- `auth` for checking sessions
- `signIn` for login actions
- `signOut` for logout actions

```txt
app/api/auth/[...nextauth]/route.js
```

Connects Auth.js to the Next.js App Router route handler system.

```txt
middleware.js
```

Protects these pages:

- `/dashboard`
- `/profile`
- `/settings`

Guests are redirected to `/login`.

```txt
app/(auth)/login/page.js
app/(auth)/login/actions.js
components/LoginForm.js
```

Custom login page using a Server Action and the Credentials provider.

```txt
app/(protected)/layout.js
```

A second layer of protection. It calls `auth()` on the server and redirects guests.

```txt
app/api/user/route.js
```

A protected Route Handler. It returns session user data only if the user is signed in.

---

## How authentication works in this project

1. The user visits `/login`.
2. The login form sends email and password to a Server Action.
3. The Server Action calls `signIn("credentials")`.
4. Auth.js runs the `authorize()` function inside `auth.js`.
5. If the user is valid, Auth.js creates a session using JWT.
6. Middleware allows the user to visit protected pages.
7. Server Components can read the session with `auth()`.

---

## Suggested teaching flow

1. Start from the home page and explain public vs protected pages.
2. Visit `/dashboard` while logged out and show the redirect to `/login`.
3. Log in with the student account.
4. Open `auth.js` and explain the Credentials provider.
5. Open `middleware.js` and explain route protection.
6. Open `app/(protected)/layout.js` and explain server-side checks.
7. Visit `/profile` and call the protected API route.
8. Show how `jwt()` and `session()` callbacks add `id` and `role` to the session.

---

## Production improvements

For a real production app, add:

- Database users with Prisma, Drizzle, Supabase, MongoDB, or another data source
- Hashed passwords using bcrypt or Argon2
- Email verification
- OAuth providers like GitHub or Google
- Role-based authorization checks
- Rate limiting on login attempts
- Better error messages and logging

---

## Folder structure

```txt
authjs-nextauth-demo/
├── app/
│   ├── (auth)/login/
│   ├── (protected)/dashboard/
│   ├── (protected)/profile/
│   ├── (protected)/settings/
│   ├── api/auth/[...nextauth]/
│   ├── api/user/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
├── lib/
├── auth.js
├── middleware.js
├── package.json
└── README.md
```
