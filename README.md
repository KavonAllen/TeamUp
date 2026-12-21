# TeamUp

## Project Description

TeamUp is a gaming community web application designed to help players find teammates, build gaming groups, and connect with others who share similar gaming interests.

## Features

- User registration and login with password hashing and JWT authentication
- Customizable gaming profiles
- Player search by gamer tag, game, platform, and skill level
- Team creation and team joining
- React-based frontend with login and registration forms
- REST API built with Node.js and Express
- MongoDB database integration

## Technologies Used

- React and Vite
- Node.js and Express
- MongoDB and Mongoose
- Axios
- JSON Web Tokens (JWT)
- bcryptjs
- Jest and Supertest
- Docker and Docker Compose
- GitHub Actions

## Testing

The backend includes automated tests using Jest and Supertest.

**Current test results: 29 tests passing.**

## Running the Project Locally

### Backend

From the project root, install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm start
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal.

### Docker

From the project root:

```bash
docker compose up -d
```

## Deployment

The project is configured to run locally using Docker Compose. Google Cloud deployment was not completed because of an account activation and signup barrier.

## Project Repository

https://github.com/KavonAllen/TeamUp
