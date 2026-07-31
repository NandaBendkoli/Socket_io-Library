import express from "express";
const PORT = 8000;
import http from "node:http";
import { Server } from "socket.io";

const app = express();

app.use(express.static("public"));

const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
    return res.sendFile("index.html");
});

io.on('connection', (socket) => {
    console.log("connection established : " + socket.id);
    socket.on('message', (data) => {
        console.log(data.toString())
        io.emit("message", data)
    })
})
server.listen(PORT, () => {
    console.log(`Server is listen on port ${PORT} http://localhost:${PORT}`)
})