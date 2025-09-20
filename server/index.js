
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
// Enable CORS for all HTTP requests
app.use(cors());

const server = http.createServer(app);
// Enable CORS for all Socket.io requests
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
        allowedHeaders: ["*"],
        credentials: true
    }
});


io.on("connection", socket => {
    console.log("a user connected", socket.id);

    socket.on("chat message", msg=>{
        console.log("message:",msg);
        io.emit("chat message",msg);
    })

    socket.on("disconnect", () => {
        console.log("user disconnected:", socket.id);
    });
})

server.listen(3000, () => {
    console.log("Server listening on http://localhost:3000");
});