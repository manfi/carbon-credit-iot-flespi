import { Client } from 'pg';

// These match the environment variables we injected via docker-compose.yml
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
    console.error("❌ Error: DATABASE_URL environment variable is missing!");
    process.exit(1);
}

const client = new Client({
    connectionString: dbUrl,
});

async function startServer() {
    try {
        // Attempt to connect to the Postgres container
        await client.connect();
        console.log("🚀 Successfully connected to the PostgreSQL metadata database!");

        // A simple keep-alive loop to keep our container running for now
        setInterval(() => {
            console.log("🤖 IoT Backend is idling, waiting for incoming MQTT packets...");
        }, 10000);

    } catch (error) {
        console.error("❌ Failed to connect to the database:", error);
        process.exit(1);
    }
}

startServer();