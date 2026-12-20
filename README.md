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
- **Database:** MongoDB Atlas
- **Authentication:** bcryptjs and JSON Web Tokens (JWT)
- **API Testing:** Jest and Supertest
- **Containerization:** Docker and Docker Compose
- **CI/CD:** GitHub Actions
- **Cloud Platform:** Google Cloud Platform (planned)

## AI Integration

GitHub Copilot is the primary AI development assistant for TeamUp. It is used for code suggestions, troubleshooting, test creation, and documentation. AI-generated suggestions are reviewed and tested before implementation.

## Development Tools and Workflow

TeamUp was developed using an iterative software development workflow. Features were implemented separately using dedicated Git branches, descriptive commits, and pull requests before being merged into the main branch.

Development tools and practices included:

- **VS Code:** Application development and code editing.
- **Git and GitHub:** Version control, feature branches, commits, and pull requests.
- **Github Copilot:** Code suggestions, troubleshooting
- **Jest and Supertest:** Automated API testing.
- **Docker and Docker Compose:** Application containerization and local testing.
- **GitHub Actions:** Automates the CI workflow by installing project dependencies, running Jest tests, and building the Docker image whenever code is pushed or a pull request is created. The workflow uses updated GitHub Actions versions to address Node.js runtime deprecation warnings.

Code changes were tested before being merged into the main branch.


## Project Status

**Current Phase:** MVP Development

The backend foundation and three core MVP features have been implemented and tested. Automated API testing is configured with Jest and Supertest. Docker containerization is working, and GitHub Actions successfully runs automated tests and builds the Docker image.

Frontend development, player discovery, team management, messaging, and additional testing remain planned.

## Automated Testing

Run the automated test suite with:

```bash
npm test
```

Current tests cover:
- API welcome endpoint.
- API health-check endpoint.
- Authentication protection for gaming profile creation.

## Docker Setup

Make sure Docker Desktop is running, then start TeamUp with:

```bash
docker compose up -d
```

View container status:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs
```

Stop the application:

```bash
docker compose down
```

The application uses environment variables from a local `.env` file. Create your own `.env` file with the required MongoDB connection string, JWT secret, and port settings. Never commit `.env` or share its secrets.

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

Screenshots and a project demonstration will be added as development progresses.