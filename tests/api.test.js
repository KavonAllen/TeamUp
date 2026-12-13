
const request = require("supertest");
const app = require("../app");

// Test the TeamUp API
describe("TeamUp API Tests", () => {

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

});
