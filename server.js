const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  socket.on("join", ({ room, role }) => {
    if (!room || !["camera", "viewer"].includes(role)) return;
    socket.join(room);
    socket.data.room = room;
    socket.data.role = role;
    socket.to(room).emit("peer-joined", { role });
  });

  for (const event of ["offer", "answer", "ice-candidate", "recording-status", "leave"]) {
    socket.on(event, (payload) => {
      const room = socket.data.room;
      if (room) socket.to(room).emit(event, payload);
    });
  }

  socket.on("disconnect", () => {
    if (socket.data.room) socket.to(socket.data.room).emit("peer-left");
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Server berjalan di port ${port}`));
