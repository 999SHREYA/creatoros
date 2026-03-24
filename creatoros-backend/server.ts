// import { Server } from "socket.io";
// import http from "http";
// import app from "./src/app.js";
// import mongoose from "mongoose";
// import { initSocket } from "./src/sockets/socket.js";

// const PORT = process.env.PORT || 5000;

// const server = http.createServer(app);

// // const io = new Server(server, {
// //   cors:{
// //     origin:"*",

// //   },
// // });

// // socket connection
// // io.on("connection", (socket) => {
// //   console.log("user connected:", socket.id);
// //  socket.on("joinWorkspace", (workspaceId) => {
// //     socket.join(workspaceId);
// //     console.log(`Joined workspace ${workspaceId}`);
// //   });
// //   // use the correct disconnect event name
// //   socket.on("disconnect", () => {
// //     console.log("user disconnected", socket.id);
// //   });
// // });

// const mongoUri = process.env.MONGO_URI;
// if (mongoUri) {
//   mongoose.connect(mongoUri).then(() => {
//     console.log("DB Connected");
//   }).catch((err) => {
//     console.error("DB connection error:", err);
//   });
// } else {
//   console.warn('MONGO_URI not set; skipping DB connection');
// }


// // Global handlers to surface errors cleanly during development
// process.on('uncaughtException', (err) => {
//   console.error('Uncaught Exception:', err);
// });

// process.on('unhandledRejection', (reason) => {
//   console.error('Unhandled Rejection:', reason);
// });
// initSocket(server);
// server.listen(PORT, () => {
//   console.log(`server is running on port ${PORT}`);
// });

// // app.listen(PORT, ()=>{
// //   console.log(`server is running on port ${PORT}`)
// // })




import { Server } from "socket.io";
import http from "http";
import app from "./src/app";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 5000;

// ✅ create HTTP server
const server = http.createServer(app);

// ✅ attach socket.io
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ✅ socket logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinWorkspace", (workspaceId) => {
    socket.join(workspaceId);
    console.log("Joined workspace:", workspaceId);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ✅ DB connect
// mongoose.connect(process.env.MONGO_URI!)
//   .then(() => console.log("DB Connected"))
//   .catch((err) => console.error(err));

// ✅ IMPORTANT: start SERVER (not app)
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});