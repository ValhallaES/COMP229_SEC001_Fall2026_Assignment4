# MyPortfolio – COMP229 Assignment 3

Full stack MERN portfolio: React front end (Vite) + Node.js / Express REST API + MongoDB (Mongoose),
with JWT authentication and two user roles (**user** and **admin**).

## Setup
1. The MongoDB Atlas connection string is in `config/config.js` (database name: `Portfolio`).
2. Install packages (once, from the `MyPortfolio` folder – front end and back end share the root `package.json`):
   ```
   npm install
   ```
3. Create the hardcoded admin account in MongoDB (once):
   ```
   npm run seed-admin
   ```
   Admin login: **admin@myportfolio.com** / **Admin229!**
   (change them with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` environment variables if you like).
4. Run front end + back end together:
   ```
   npm run dev
   ```
   - Front end: http://localhost:5173 (Vite proxies `/api` and `/auth` to the back end)
   - Back end:  http://localhost:3000

## User roles
| Role | How you get it | What you can do |
|---|---|---|
| Visitor (not signed in) | – | View Projects and Education, send the Contact form, Sign Up / Sign In |
| user | Sign Up form (every new account is a "user") | Everything a visitor can do + view the Contact messages |
| admin | `npm run seed-admin` (hardcoded in the database) | Add / edit / delete Projects, Qualifications, Contact messages and Users |

## Front end (client/src)
| Page | Path | Notes |
|---|---|---|
| Sign Up | /signup | name, email, password (React form with state) |
| Sign In | /signin | saves the JWT token in the AuthProvider state + sessionStorage |
| Projects | /projects | list from the database; admin: add / edit / delete |
| Education | /education | qualifications from the database; admin: add / edit / delete |
| Contact | /contact | saves the message in the database (POST /api/contacts) |
| Messages | /messages | signed in only; admin: edit / delete |
| Users | /users | admin only; change role, edit, delete |

- `lib/AuthProvider.jsx` + `lib/auth-context.js` – authentication state (React Context)
- `lib/api-auth.js`, `lib/api-crud.js` – calls to the back end APIs (fetch)
- `lib/PrivateRoute.jsx` – protected pages (signed in / admin only)
- `components/ItemForm.jsx`, `components/ItemManager.jsx` – reusable form and CRUD list

## REST APIs
| Method | URL | Who |
|---|---|---|
| POST | /auth/signin | anyone – returns `{ token, user }` (user includes `role`) |
| GET | /auth/signout | anyone |
| GET | /api/projects, /api/projects/:id | anyone |
| POST, PUT, DELETE | /api/projects(/:id) | admin |
| GET | /api/qualifications, /api/qualifications/:id | anyone |
| POST, PUT, DELETE | /api/qualifications(/:id) | admin |
| POST | /api/contacts | anyone (contact form) |
| GET | /api/contacts, /api/contacts/:id | signed in |
| PUT, DELETE | /api/contacts(/:id) | admin |
| POST | /api/users | anyone (sign up, role is always "user") |
| GET, DELETE | /api/users | admin |
| GET, PUT, DELETE | /api/users/:id | that user or admin (only admin can change `role`) |

Protected routes need the header `Authorization: Bearer <token>`
(401 = no / invalid token, 403 = not allowed for your role).
