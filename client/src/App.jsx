
import { useState } from "react";
import api from "./api";
import "./App.css";

function App() {
    const [message, setMessage] = useState("Find your next gaming teammate.");
    const [activeTab, setActiveTab] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.data.token);
            setMessage("Login successful! Welcome to TeamUp.");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to log in."
            );
        }
    };

    const handleRegister = async (event) => {
        event.preventDefault();

        try {
            await api.post("/auth/register", {
                username,
                email,
                password
            });

            setMessage("Account created successfully! You can now log in.");
            setActiveTab("login");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to register."
            );
        }
    };

    return (
        <div className="app">
            <header className="navbar">
                <h1>Team<span>Up</span></h1>
                <p>Find teammates. Build teams. Win together.</p>
            </header>

            <main className="hero">
                <section className="hero-content">
                    <p className="eyebrow">YOUR GAMING COMMUNITY</p>
                    <h2>Gaming is better <span>together.</span></h2>
                    <p>
                        Connect with players, discover new teammates,
                        and build your next winning team.
                    </p>
                </section>

                <section className="auth-card">
                    <div className="tabs">
                        <button
                            className={activeTab === "login" ? "active" : ""}
                            onClick={() => setActiveTab("login")}
                        >
                            Login
                        </button>

                        <button
                            className={activeTab === "register" ? "active" : ""}
                            onClick={() => setActiveTab("register")}
                        >
                            Register
                        </button>
                    </div>

                    <h3>
                        {activeTab === "login"
                            ? "Welcome Back"
                            : "Create Your Account"}
                    </h3>

                    <p className="form-description">
                        {activeTab === "login"
                            ? "Log in to find your next teammate."
                            : "Join the TeamUp gaming community."}
                    </p>

                    <form onSubmit={
                        activeTab === "login"
                            ? handleLogin
                            : handleRegister
                    }>
                        {activeTab === "register" && (
                            <input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        )}

                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button className="submit-button" type="submit">
                            {activeTab === "login"
                                ? "Log In"
                                : "Create Account"}
                        </button>
                    </form>

                    <p className="message">{message}</p>
                </section>
            </main>

            <footer>
                <p>TeamUp © 2026 | Find Your Team. Play Together.</p>
            </footer>
        </div>
    );
}

export default App;
