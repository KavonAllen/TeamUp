const request = require("supertest");
process.env.JWT_SECRET = "teamup-test-secret";

jest.mock("../models/User", () => ({
    findOne: jest.fn(),
    create: jest.fn()
}));

jest.mock("../models/GamingProfile", () => ({
    findOne: jest.fn(),
    find: jest.fn(),
    create: jest.fn()
}));

jest.mock("../models/Team", () => ({
    create: jest.fn(),
    findById: jest.fn()
}));

const User = require("../models/User");
const GamingProfile = require("../models/GamingProfile");
const Team = require("../models/Team");
const app = require("../app");

// Test the TeamUp API
describe("TeamUp API Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Test successful team creation
    test("POST /api/teams should create a new team", async () => {
        const mockTeam = {
            _id: "507f1f77bcf86cd799439012",
            name: "COD Champions",
            game: "Call of Duty",
            description: "Competitive team",
            leader: "507f1f77bcf86cd799439011",
            members: ["507f1f77bcf86cd799439011"]
        };

        Team.create.mockResolvedValue(mockTeam);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/teams")
            .set("Authorization", `Bearer ${token}`)
            .send({
                name: "COD Champions",
                game: "Call of Duty",
                description: "Competitive team"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.name).toBe("COD Champions");
        expect(Team.create).toHaveBeenCalled();
    });

    // Test team creation with missing required fields
    test("POST /api/teams should reject missing fields", async () => {
        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/teams")
            .set("Authorization", `Bearer ${token}`)
            .send({
                description: "Competitive team"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(Team.create).not.toHaveBeenCalled();
    });


    // Test successful team joining
    test("POST /api/teams/:id/join should add a member", async () => {
        const mockTeam = {
            members: [],
            save: jest.fn().mockResolvedValue(true)
        };

        Team.findById.mockResolvedValue(mockTeam);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/teams/507f1f77bcf86cd799439012/join")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(mockTeam.members).toContain("507f1f77bcf86cd799439011");
        expect(mockTeam.save).toHaveBeenCalled();
    });

    // Test joining a team that does not exist
    test("POST /api/teams/:id/join should return 404 for missing teams", async () => {
        Team.findById.mockResolvedValue(null);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/teams/507f1f77bcf86cd799439012/join")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
    });

    // Test successful player search
test("GET /api/profile/search should return matching players", async () => {
    const mockPlayers = [
        {
            gamerTag: "ProGamer",
            games: ["Call of Duty"],
            platforms: ["PC"],
            skillLevel: "Advanced"
            }
        ];

    GamingProfile.find.mockReturnValue({
        select: jest.fn().mockReturnValue({
            sort: jest.fn().mockResolvedValue(mockPlayers)
            })
        });

    const token = require("jsonwebtoken").sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
        );

    const response = await request(app)
        .get("/api/profile/search?game=Call%20of%20Duty&platform=PC&skillLevel=Advanced")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
    expect(response.body.data[0].gamerTag).toBe("ProGamer");
    });

    // Test player search when a database error occurs
test("GET /api/profile/search should handle server errors", async () => {
    GamingProfile.find.mockImplementation(() => {
        throw new Error("Database error");
        });

    const token = require("jsonwebtoken").sign(
        { id: "507f1f77bcf86cd799439011" },
        process.env.JWT_SECRET
        );

    const response = await request(app)
        .get("/api/profile/search")
        .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
        "Unable to search for players."
        );
     });

    test("POST /api/profile should reject an invalid token", async () => {
    const response = await request(app)
        .post("/api/profile")
        .set("Authorization", "Bearer invalid-token")
        .send({
            gamerTag: "TestGamer"
        });

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
        "Invalid or expired authentication token."
        );
    });
    
    // Test the welcome route
    test("GET / should return the welcome message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Welcome to the TeamUp API!");
    });

    // Test the health check route
    test("GET /api/health should confirm the server is running", async () => {
        const response = await request(app).get("/api/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("TeamUp server is running successfully.");
    });

    // Test profile access without authentication
    test("POST /api/profile should reject requests without a token", async () => {
        const response = await request(app)
            .post("/api/profile")
            .send({
                gamerTag: "TestGamer"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Access denied. Authentication token required."
        );
    });

        // Test profile creation without a gamer tag
    test("POST /api/profile should reject a missing gamer tag", async () => {
        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/profile")
            .set("Authorization", `Bearer ${token}`)
            .send({
                bio: "Looking for teammates"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Please provide a gamer tag."
        );
    });

        // Test preventing duplicate gaming profiles
    test("POST /api/profile should reject an existing profile", async () => {
        GamingProfile.findOne.mockResolvedValue({
            gamerTag: "ExistingGamer"
        });

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/profile")
            .set("Authorization", `Bearer ${token}`)
            .send({
                gamerTag: "NewGamer"
            });

        expect(response.statusCode).toBe(409);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "You already have a gaming profile."
        );
    });

        // Test successful user registration
    test("POST /api/auth/register should create a new user", async () => {
        const mockUser = {
            _id: "507f1f77bcf86cd799439011",
            username: "NewGamer",
            email: "newgamer@example.com"
        };

        User.findOne.mockResolvedValue(null);
        User.create.mockResolvedValue(mockUser);

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "NewGamer",
                email: "newgamer@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe(
            "User registered successfully."
        );
        expect(response.body.data.username).toBe("NewGamer");
        expect(response.body.data.email).toBe("newgamer@example.com");
        expect(User.create).toHaveBeenCalledWith({
            username: "NewGamer",
            email: "newgamer@example.com",
            password: "Password123"
        });
    });

        // Test login when a database error occurs
    test("POST /api/auth/login should handle server errors", async () => {
        User.findOne.mockRejectedValue(new Error("Database error"));

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Unable to log in."
        );
    });

        // Test registration when user creation fails
    test("POST /api/auth/register should handle server errors", async () => {
        User.findOne.mockResolvedValue(null);
        User.create.mockRejectedValue(new Error("Database error"));

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "NewGamer",
                email: "newgamer@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Unable to register user."
        );
    });

        // Test successful gaming profile creation
    test("POST /api/profile should create a gaming profile", async () => {
        const mockProfile = {
            gamerTag: "NewGamer",
            bio: "Looking for teammates",
            games: ["Call of Duty"],
            platforms: ["PC"],
            skillLevel: "Advanced",
            availability: "Evenings"
        };

        GamingProfile.findOne.mockResolvedValue(null);
        GamingProfile.create.mockResolvedValue(mockProfile);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/profile")
            .set("Authorization", `Bearer ${token}`)
            .send(mockProfile);

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe(
            "Gaming profile created successfully."
        );
        expect(response.body.data.gamerTag).toBe("NewGamer");
        expect(GamingProfile.create).toHaveBeenCalledWith(
        expect.objectContaining({
        gamerTag: "NewGamer"
    })
        );
    });

        // Test profile creation when a database error occurs
    test("POST /api/profile should handle server errors", async () => {
        GamingProfile.findOne.mockResolvedValue(null);
        GamingProfile.create.mockRejectedValue(
            new Error("Database error")
        );

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .post("/api/profile")
            .set("Authorization", `Bearer ${token}`)
            .send({
                gamerTag: "NewGamer",
                bio: "Looking for teammates",
                games: ["Call of Duty"],
                platforms: ["PC"],
                skillLevel: "Advanced",
                availability: "Evenings"
            });

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Unable to create gaming profile."
        );
    });

        // Test retrieving a profile that does not exist
    test("GET /api/profile/me should return 404 when no profile exists", async () => {
        GamingProfile.findOne.mockResolvedValue(null);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .get("/api/profile/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Gaming profile not found."
        );
    });

        // Test successful gaming profile retrieval
    test("GET /api/profile/me should return the user's gaming profile", async () => {
        const mockProfile = {
            gamerTag: "TestGamer",
            bio: "Looking for teammates",
            games: ["Call of Duty"],
            platforms: ["PC"],
            skillLevel: "Advanced",
            availability: "Evenings"
        };

        GamingProfile.findOne.mockResolvedValue(mockProfile);

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .get("/api/profile/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.gamerTag).toBe("TestGamer");
    });

        // Test profile retrieval when a database error occurs
    test("GET /api/profile/me should handle server errors", async () => {
        GamingProfile.findOne.mockRejectedValue(
            new Error("Database error")
        );

        const token = require("jsonwebtoken").sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const response = await request(app)
            .get("/api/profile/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Unable to retrieve gaming profile."
        );
    });

    // Test registration with missing required fields
    test("POST /api/auth/register should reject missing fields", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "TestGamer"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Please provide a username, email, and password."
        );
    });

    // Test registration with a username that is too short
    test("POST /api/auth/register should reject short usernames", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "AB",
                email: "test@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Username must be at least 3 characters long."
        );
    });

    // Test registration with an invalid email address
    test("POST /api/auth/register should reject invalid email addresses", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "TestGamer",
                email: "invalid-email",
                password: "Password123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Please provide a valid email address."
        );
    });

    // Test registration with a password that is too short
    test("POST /api/auth/register should reject short passwords", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "TestGamer",
                email: "test@example.com",
                password: "short"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Password must be at least 8 characters long."
        );
    });

           // Test registration with an email that already exists
    test("POST /api/auth/register should reject duplicate emails", async () => {
        User.findOne.mockResolvedValue({
            email: "test@example.com"
        });

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "NewGamer",
                email: "test@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(409);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Username or email is already registered."
        );
        expect(User.findOne).toHaveBeenCalled();
    });

    // Test login with missing required fields
    test("POST /api/auth/login should reject missing credentials", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Please provide an email and password."
        );
    });

    // Test login with an email that does not exist
    test("POST /api/auth/login should reject invalid email addresses", async () => {
        User.findOne.mockResolvedValue(null);

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "unknown@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Invalid email or password."
        );
    });
        // Test login with an incorrect password
    test("POST /api/auth/login should reject incorrect passwords", async () => {
        User.findOne.mockResolvedValue({
            comparePassword: jest.fn().mockResolvedValue(false)
        });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com",
                password: "WrongPassword123"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Invalid email or password."
        );
    });

        // Test successful user login
    test("POST /api/auth/login should log in an existing user", async () => {
        const mockUser = {
            _id: "507f1f77bcf86cd799439011",
            username: "TestGamer",
            email: "test@example.com",
            comparePassword: jest.fn().mockResolvedValue(true)
        };

        User.findOne.mockResolvedValue(mockUser);

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com",
                password: "Password123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successful.");
        expect(response.body.data.username).toBe("TestGamer");
        expect(response.body.data.email).toBe("test@example.com");
        expect(response.body.data.token).toBeDefined();
        const decodedToken = require("jsonwebtoken").verify(
            response.body.data.token,
            process.env.JWT_SECRET
            );

        expect(decodedToken.id).toBe("507f1f77bcf86cd799439011");
        expect(mockUser.comparePassword).toHaveBeenCalledWith(
            "Password123"
        );
    });
});