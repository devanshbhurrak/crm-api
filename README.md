# CRM API

Lightweight CRM backend API built with Node.js, Express and MongoDB.

## Repository structure

- [.env](.env)  
- [package.json](package.json)  
- [server.js](server.js) — application entry; starts the server and registers routers.  
- [config/db.js](config/db.js) — database connection: [`connectDB`](config/db.js).  
- [controllers/authController.js](controllers/authController.js) — auth handlers: [`registerUser`](controllers/authController.js), [`loginUser`](controllers/authController.js), [`logoutUser`](controllers/authController.js), [`getProfile`](controllers/authController.js).  
- [controllers/enquiryController.js](controllers/enquiryController.js) — enquiry handlers: [`createEnquiry`](controllers/enquiryController.js), [`getPublicEnquiries`](controllers/enquiryController.js), [`claimEnquiry`](controllers/enquiryController.js), [`getMyEnquiries`](controllers/enquiryController.js).  
- [middleware/authMiddleware.js](middleware/authMiddleware.js) — auth middleware: [`authMiddleware`](middleware/authMiddleware.js).  
- [models/User.js](models/User.js) — Mongoose model: [`User`](models/User.js).  
- [models/Enquiry.js](models/Enquiry.js) — Mongoose model: [`Enquiry`](models/Enquiry.js).  
- [routes/auth.js](routes/auth.js) — auth routes (uses controllers and [`authMiddleware`](middleware/authMiddleware.js)).  
- [routes/enquiry.js](routes/enquiry.js) — enquiry routes (uses controllers and [`authMiddleware`](middleware/authMiddleware.js)).

## Requirements

- Node.js (v16+ recommended)  
- MongoDB (Atlas or local). Provide connection string in `.env`.

Files to inspect for implementation details: [server.js](server.js), [config/db.js](config/db.js), [routes/auth.js](routes/auth.js), [routes/enquiry.js](routes/enquiry.js), [controllers/authController.js](controllers/authController.js), [controllers/enquiryController.js](controllers/enquiryController.js), [middleware/authMiddleware.js](middleware/authMiddleware.js), [models/User.js](models/User.js), [models/Enquiry.js](models/Enquiry.js).

## Environment variables

Create a `.env` at project root (example present in [.env](.env)):

- PORT — server port (default 4000)  
- MONGO_URI — MongoDB connection string  
- JWT_SECRET — secret to sign JWTs

Example:
```
PORT=4000
MONGO_URI=<your-mongo-uri>
JWT_SECRET=<your-secret>
```

## Install & run

Install dependencies and start with nodemon:

```sh
npm install
npm run start
```

The server starts in [server.js](server.js) and connects to MongoDB via [`connectDB`](config/db.js).

## API (base: http://localhost:$PORT/api)

Auth endpoints ([routes/auth.js](routes/auth.js)):

- POST /api/user/register — handler: [`registerUser`](controllers/authController.js)  
  Body: { name, email, password }  
  Registers a new user and sets an HTTP-only cookie token.

- POST /api/user/login — handler: [`loginUser`](controllers/authController.js)  
  Body: { email, password }  
  Returns token and sets cookie.

- POST /api/user/logout — handler: [`logoutUser`](controllers/authController.js) — protected via [`authMiddleware`](middleware/authMiddleware.js)

- GET /api/user/profile — handler: [`getProfile`](controllers/authController.js) — protected via [`authMiddleware`](middleware/authMiddleware.js)

Enquiry endpoints ([routes/enquiry.js](routes/enquiry.js)):

- POST /api/enquiries/ — handler: [`createEnquiry`](controllers/enquiryController.js)  
  Body: { name, email, phone, course, message } — creates an enquiry.

- GET /api/enquiries/public — handler: [`getPublicEnquiries`](controllers/enquiryController.js)  
  Returns enquiries where `claimedBy` is null.

- PUT /api/enquiries/claim/:enquiryId — handler: [`claimEnquiry`](controllers/enquiryController.js) — protected via [`authMiddleware`](middleware/authMiddleware.js). Claims the enquiry for the authenticated user.

- GET /api/enquiries/my — handler: [`getMyEnquiries`](controllers/enquiryController.js) — protected via [`authMiddleware`](middleware/authMiddleware.js). Returns enquiries claimed by the authenticated user.

## Models

- [`User`](models/User.js) — fields: name, email, password (hashed), phone, role, status. See [models/User.js](models/User.js).  
- [`Enquiry`](models/Enquiry.js) — fields: name, email, phone, course, message, status, claimedBy, claimedAt. See [models/Enquiry.js](models/Enquiry.js).

## Authentication

- JWTs are signed using `process.env.JWT_SECRET`. Tokens are returned in JSON and set as an HTTP-only cookie named `token`.  
- Protected routes use [`authMiddleware`](middleware/authMiddleware.js), which reads the token from `req.cookies.token` or the `Authorization: Bearer <token>` header and attaches the user object to `req.user`.

## Notes & troubleshooting

- Ensure `.env` contains a valid `MONGO_URI` and `JWT_SECRET`. See [.env](.env).  
- If connection fails, check console logs from [config/db.js](config/db.js) and that your Atlas IP whitelist / credentials are correct.  
- Common issues: invalid JWT_SECRET, expired tokens, invalid MONGO_URI. Middleware errors are logged by [`authMiddleware`](middleware/authMiddleware.js).

## Useful files

- [server.js](server.js)  
- [package.json](package.json)  
- [config/db.js](config/db.js) (`connectDB`)  
- [routes/auth.js](routes/auth.js)  
- [routes/enquiry.js](routes/enquiry.js)  
- [controllers/authController.js](controllers/authController.js) (`registerUser`, `loginUser`, `logoutUser`, `getProfile`)  
- [controllers/enquiryController.js](controllers/enquiryController.js) (`createEnquiry`, `getPublicEnquiries`, `claimEnquiry`, `getMyEnquiries`)  
- [middleware/authMiddleware.js](middleware/authMiddleware.js) (`authMiddleware`)  
- [models/User.js](models/User.js) (`User`)  
- [models/Enquiry.js](models/Enquiry.js) (`Enquiry`)  
- [.env](.env)
