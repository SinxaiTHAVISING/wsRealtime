import express from "express";
import cors from "cors";
import http from "http";
import router from "./app/routes/index";
import {setupWebSocket} from "./app/socket/index"
// import { wsRooms, removeClient } from "./app/socket/socketManager";
// import { handleSocketMessage } from "./app/socket/chatHandler";
// import { handleOrderSocket } from "./app/socket/orderHandler";
const app = express();
app.use(cors());
app.use(express.json());
app.use(router);

const server = http.createServer(app);
// const wss = new WebSocketServer({ server });
// setup websocket
setupWebSocket(server);
// wss.on("connection", (ws) => {
//   wsRooms.set(ws, new Set());
//   ws.on("message", (raw) => {
//   try {
//     const data = JSON.parse(raw.toString());

//     handleSocketMessage(ws, data);
//     handleOrderSocket(ws, data);

//   } catch (err) {
//     console.error("Invalid message:", err);
//   }
// });
//   ws.on("close", () => removeClient(ws));

//   ws.on("error", (err) => console.error("Socket error:", err));
// });

server.listen(3000, () => console.log("Server running on port 3000"));
