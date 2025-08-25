const app = require('./app');

const {initializeDatabase} = require('./services/databaseServices');

initializeDatabase().then(() => {
    console.log("Database initialized successfully.");
}).catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
});