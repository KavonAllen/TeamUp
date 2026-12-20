# TeamUp

## Project Description

TeamUp is a gaming community web application designed to help players find teammates, build gaming groups, and connect with others who share similar interests. Users can create gaming profiles, discover players, form teams, and communicate with teammates.

## Core Features

### Completed MVP Features
- User registration with password hashing.
- User login with JSON Web Token (JWT) authentication.
- Gaming profile creation.
- Retrieve the authenticated user's gaming profile.
- Protected API routes that require authentication.

### Planned Features
- Player search with filters for games, platforms, and skill levels.
- Team creation and player invitations.
- Messaging and team notifications.

## Technology Stack

- **Frontend:** React (planned)
- **Backend:** Node.js and Express
- **Database:** MongoDB Atlas for external development and MongoDB 7 for local Docker Compose deployment
- **Authentication:** bcryptjs and JSON Web Tokens (JWT)
- **API Testing:** Jest and Supertest
- **Containerization:** Docker and Docker Compose
- **CI/CD:** GitHub Actions
- **Cloud Platform:** Google Cloud Platform (not deployed; local Docker Compose is used as the approved alternative)

## Development Tools and Workflow

TeamUp was developed using an iterative software development workflow. Features were implemented separately using dedicated Git branches, descriptive commits, and pull requests before being merged into the main branch.

Development tools and practices included:

- **VS Code:** Application development and code editing.
- **Git and GitHub:** Version control, feature branches, commits, and pull requests.
- **Jest and Supertest:** Automated API testing.
- **Docker and Docker Compose:** Application containerization and local testing.
- **GitHub Actions:** Automates the CI workflow by installing project dependencies, running Jest tests, and building the Docker image whenever code is pushed or a pull request is created.

No AI coding assistant was used during development. Code implementation, troubleshooting, testing, and documentation were completed through direct development work.

## Project Status

**Current Phase:** MVP Development and Containerization

The backend foundation and core MVP features have been implemented and tested. Automated API testing is configured with Jest and Supertest, with 23 passing tests and 100% reported test coverage.

Docker Compose successfully runs both the TeamUp API and MongoDB containers locally. GitHub Actions successfully runs automated tests and builds the Docker image.

Frontend development, player discovery, team management, messaging, and additional features remain planned.

## Automated Testing

Run the automated test suite with:

```bash
npm test
```

Generate a test coverage report with:

```bash
npm test -- --coverage
```

Current testing results:
- 23 automated tests passing.
- 100% statement coverage.
- 100% branch coverage.
- 100% function coverage.
- 100% line coverage.

Tests cover API responses, user registration, login, authentication, gaming profile creation and retrieval, validation errors, and server error handling.

## Docker Setup

Make sure Docker Desktop is running and that your root-level `.env` file contains the required `JWT_SECRET` and `PORT` variables.

Start the application and database containers:

```bash
docker compose up -d
```

The Docker Compose configuration starts two containers:

- **teamup-api:** Runs the Express backend on port 5000.
- **teamup-mongodb:** Runs MongoDB 7 on port 27017.

The API connects to the MongoDB container through Docker's internal network.

Access the application:

- API welcome endpoint: http://localhost:5000
- API health check: http://localhost:5000/api/health

View container status:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs
```

Stop the containers:

```bash
docker compose down
```

MongoDB data is stored in a persistent Docker volume named `mongodb_data`.

The application uses environment variables for database configuration and authentication. Never commit `.env` files or expose their secrets.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Server health check |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| POST | `/api/profile` | Create a gaming profile (authentication required) |
| GET | `/api/profile/me` | Retrieve the logged-in user's profile (authentication required) |

## Repository

GitHub: https://github.com/KavonAllen/TeamUp

## Screenshots and Demo

Screenshots documenting the working application, Docker containers, and testing results are being collected as project evidence.