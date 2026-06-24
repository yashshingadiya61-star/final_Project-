const express = require("express");
const cors = require("cors");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = "interview_portal_secret_key";

// ==================== MIDDLEWARE ====================

// Verify JWT Token
const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"];

    if (!token) {
        return res.json({
            success: false,
            message: "Token is required"
        });
    }

    try {
        const decoded = jwt.verify(token.replace("Bearer ", ""), JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (err) {
        return res.json({
            success: false,
            message: "Invalid token"
        });
    }
};

// ==================== ROUTES ====================

// 1. POST /register
app.post("/register", (req, res) => {
    const { fullname, email, password, targetRole, experience } = req.body;

    // Validate input
    if (!fullname || !email || !password || !targetRole || !experience) {
        return res.json({
            success: false,
            message: "All fields are required"
        });
    }

    // Check if user already exists
    db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
        if (err) {
            console.log(err);
            return res.json({
                success: false,
                message: "Database error"
            });
        }

        if (results.length > 0) {
            return res.json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        bcryptjs.hash(password, 10, (err, hashedPassword) => {
            if (err) {
                return res.json({
                    success: false,
                    message: "Error hashing password"
                });
            }

            // Insert user into database
            const userData = {
                fullname: fullname,
                email: email,
                password: hashedPassword,
                targetRole: targetRole,
                experience: experience,
                joinDate: new Date()
            };

            db.query("INSERT INTO users SET ?", userData, (err, result) => {
                if (err) {
                    console.log(err);
                    return res.json({
                        success: false,
                        message: "Error registering user"
                    });
                }

                // Create JWT token
                const token = jwt.sign(
                    { id: result.insertId, email: email },
                    JWT_SECRET,
                    { expiresIn: "7d" }
                );

                return res.json({
                    success: true,
                    message: "User registered successfully",
                    token: token,
                    user: {
                        id: result.insertId,
                        fullname: fullname,
                        email: email,
                        targetRole: targetRole,
                        experience: experience
                    }
                });
            });
        });
    });
});

// 2. POST /login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({
            success: false,
            message: "Email and password are required"
        });
    }

    // Find user by email
    db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
        if (err) {
            console.log(err);
            return res.json({
                success: false,
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.json({
                success: false,
                message: "Email not found"
            });
        }

        const user = results[0];

        // Compare passwords
        bcryptjs.compare(password, user.password, (err, isPasswordValid) => {
            if (err) {
                return res.json({
                    success: false,
                    message: "Error comparing passwords"
                });
            }

            if (!isPasswordValid) {
                return res.json({
                    success: false,
                    message: "Incorrect password"
                });
            }

            // Create JWT token
            const token = jwt.sign(
                { id: user.id, email: user.email },
                JWT_SECRET,
                { expiresIn: "7d" }
            );

            return res.json({
                success: true,
                message: "Login successful",
                token: token,
                user: {
                    id: user.id,
                    fullname: user.fullname,
                    email: user.email,
                    targetRole: user.targetRole,
                    experience: user.experience,
                    joinDate: user.joinDate
                }
            });
        });
    });
});

// 3. GET /profile
app.get("/profile", verifyToken, (req, res) => {
    db.query(
        "SELECT id, fullname, email, targetRole, experience, joinDate FROM users WHERE id = ?",
        [req.userId],
        (err, results) => {
            if (err) {
                console.log(err);
                return res.json({
                    success: false,
                    message: "Database error"
                });
            }

            if (results.length === 0) {
                return res.json({
                    success: false,
                    message: "User not found"
                });
            }

            return res.json({
                success: true,
                user: results[0]
            });
        }
    );
});

// ==================== BASIC ROUTES ====================
app.get("/dashboard-stats", (req, res) => {

    db.query(
        "SELECT COUNT(*) AS totalInterviews, AVG(score) AS averageScore FROM interviews",
        (err, results) => {

            if (err) {
                return res.json({
                    success: false,
                    message: "Database Error"
                });
            }

            res.json({
                success: true,
                totalInterviews: results[0].totalInterviews,
                averageScore: Math.round(results[0].averageScore || 0)
            });
        }
    );
});
app.get("/interview-history", (req, res) => {

    db.query(
        "SELECT * FROM interviews ORDER BY created_at DESC",
        (err, results) => {

            if (err) {
                return res.json({
                    success: false,
                    message: "Database Error"
                });
            }

            res.json({
                success: true,
                interviews: results
            });
        }
    );
});   
app.get("/test-interview", (req, res) => {

    db.query(
        "INSERT INTO interviews (user_id, job_role, score, feedback) VALUES (?, ?, ?, ?)",
        [1, "Frontend Developer", 85, "Good Performance"],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.json(err);
            }

            res.json({
                success: true,
                message: "Interview Saved"
            });
        }
    );
});
app.get("/", (req, res) => {
    res.send("Interview Portal Backend - Server Running");
});

app.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend Working Successfully"
    });
});

// ==================== SERVER START ====================

app.listen(5000, () => {
    console.log("✅ Server Running on Port 5000");
    console.log("📍 Available Routes:");
    console.log("   POST   /register   - Register new user");
    console.log("   POST   /login      - Login user");
    console.log("   GET    /profile    - Get user profile (requires token)");
});

module.exports = app;
