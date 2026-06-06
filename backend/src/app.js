import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { Server } from "socket.io";
import { createServer } from "http";
import { socketHandler } from "./socket/handlerSocket.js";

const app = express();
const httpServer = createServer(app);
// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());

// socket.io setup
const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

io.on("connection", (socket) => {
  console.log("a user connected",socket.id);
  socketHandler(io,socket);
});
// Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});
httpServer.listen(5000, () => {
  console.log("Server is running on port 5000");
});
