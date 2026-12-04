import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { UserRepository } from "./repositories/UserRepository";

import { PasswordService } from "./services/PasswordService";
import { TokenService } from "./services/TokenService";
import { AuthService } from "./services/AuthService";

import { AuthController } from "./controllers/AuthController";
import { createAuthRouter } from "./routes/auth.routes";

import { errorMiddleware } from "./middleware/errorMiddleware";
import { AuthMiddleware } from "./middleware/AuthMiddleware";
import { pool } from "./config/database";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet());

app.use(express.json({
    limit: "10kb"
}));

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
// Dependencies
const userRepository = new UserRepository();
const passwordService = new PasswordService();
const tokenService = new TokenService();

// Application service
const authService = new AuthService(
    userRepository,
    passwordService,
    tokenService
);

// Controller
const authController = new AuthController(authService);
const authMiddleware = new AuthMiddleware(tokenService);
// health checkpoint
app.get("/api/health", async (req, res, next) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "OK",
            database: "connected",
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        next(error);
    }
});
// Routes
app.use("/api/auth", createAuthRouter(authController,authMiddleware));

// Error handling (must be after routes)
app.use(errorMiddleware);

export default app;