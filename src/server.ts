import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

app.use(express.static(path.join(__dirname, "../public")));


io.on("connection", (socket) => {
    console.log(`New user connected: ${socket.id}`);

    socket.on("chatMessage", (msg: string) => {
        console.log(`Message from ${socket.id}: ${msg}`);
        socket.emit("messageReceived", `Server received: ${msg}`);
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = 3000;
httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


