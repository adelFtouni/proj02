import "dotenv/config";
import app from "./app";
import { pool } from "./config/database";

const PORT = Number(process.env.PORT) || 3000;

async function startServer(): Promise<void> {
    try {
        await pool.query("SELECT 1");

        const server = app.listen(PORT, () => {
            console.log("PostgreSQL connected successfully");
            console.log(`Server running on port ${PORT}`);
        });

        const shutdown = (signal: string) => {
            console.log(`${signal} received. Shutting down...`);

            server.close(async () => {
                try {
                    await pool.end();
                    console.log("Database connections closed");
                    process.exit(0);
                } catch (error) {
                    console.error("Shutdown failed:", error);
                    process.exit(1);
                }
            });
        };

        process.once("SIGINT", () => shutdown("SIGINT"));
        process.once("SIGTERM", () => shutdown("SIGTERM"));

    } catch (error) {
        console.error("Failed to start application:", error);
        await pool.end();
        process.exit(1);
    }
}

startServer();