const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

io.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});

app.post("/notify", (req, res) => {
    const { message, type } = req.body;

    io.emit("notification", {
        message,
        type,
    });

    return res.json({
        success: true,
    });
});

server.listen(3001, () => {
    console.log("Realtime server running on port 3001");
});