# Around the U.S. — Full Stack
# Tripleten web_project_api_full

A full-stack web application developed as part of the TripleTen Web Development Bootcamp (Sprint 18). Users can register, sign in, edit their profiles, and manage and like photo cards.

## Production URLs

- Frontend: https://around-higor.mooo.com
- Backend API: https://api-around-higor.mooo.com

The backend is deployed on AWS EC2. The frontend production deployment is in progress.

## Technologies

- Frontend: React, Vite, JavaScript, HTML and CSS.
- Backend: Node.js, Express, MongoDB and Mongoose.
- Authentication and validation: JWT, bcrypt, Celebrate and Joi.
- Logging: Winston and express-winston.
- Deployment: Ubuntu, AWS EC2, NGINX, PM2, Certbot and Let's Encrypt.

## Project structure

- `frontend/` — React application.
- `backend/` — Express REST API and database models.

## Local development

Prerequisites: Node.js, npm and a running local MongoDB instance.

Start the backend from the project root:

```bash
cd backend
npm ci
node app.js
```

In a separate terminal, from the project root, start the frontend:

```bash
cd frontend
npm ci
npm run dev
```

| Environment | Frontend | Backend |
| --- | --- | --- |
| Development | http://localhost:5173 | http://localhost:3000 |
| Production | https://around-higor.mooo.com | https://api-around-higor.mooo.com |

## Production configuration

The backend uses `NODE_ENV=production` and a private `JWT_SECRET` configured on the server. Production secrets must not be committed to Git. NGINX serves the frontend build and forwards API requests to Express. PM2 manages the backend process.

## Author

Higor Moriyama Souza
