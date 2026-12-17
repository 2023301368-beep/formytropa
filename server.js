
const express = require("express");
const path = require("path");

const app = express();

// =====================================
// SERVER CONFIGURATION
// =====================================

const PORT = process.env.PORT || 3000;

const publicDirectory = __dirname;


// =====================================
// SERVE WEBSITE FILES
// =====================================

app.use(express.static(publicDirectory));


// =====================================
// HOMEPAGE
// =====================================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(publicDirectory, "index.html")
    );

});


// =====================================
// HANDLE 404 ERRORS
// =====================================

app.use((req, res) => {

    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>Sorry, this page does not exist.</p>
        <a href="/">Return to Home</a>
    `);

});


// =====================================
// START SERVER
// =====================================

const server = app.listen(PORT, () => {

    console.log("-----------------------------------");
    console.log("❤️ WEBSITE");
    console.log("-----------------------------------");
    console.log("Status: ONLINE");
    console.log(`Website: http://localhost:${PORT}`);
    console.log("-----------------------------------");

});


// =====================================
// SERVER ERROR HANDLING
// =====================================

server.on("error", (error) => {

    console.error("Server Error:", error.message);

});


// =====================================
// GRACEFUL SERVER SHUTDOWN
// =====================================

process.on("SIGINT", () => {

    console.log("\nClosingWebsite...");

    server.close(() => {

        console.log("Server stopped successfully.");

        process.exit(0);

    });

});
