import { WebSocketServer } from "ws";
import { wsRooms, removeClient } from "./socketManager";
import { handleSocketMessage } from "./chatHandler";
import { handleOrderSocket } from "./orderHandler";

const MAX_MESSAGE_SIZE = 10_000; // 10KB

function heartbeat(this: any) {
  this.isAlive = true;
}

export function setupWebSocket(server: any) {
  const wss = new WebSocketServer({ server });

  // ❤️ heartbeat ป้องกัน zombie connection
  const interval = setInterval(() => {
    wss.clients.forEach((ws: any) => {
      if (!ws.isAlive) return ws.terminate();
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on("connection", (ws, req) => {
    wsRooms.set(ws, new Set());

    (ws as any).isAlive = true;
    ws.on("pong", heartbeat);

    ws.on("message", (raw) => {
      // 🛑 ป้องกัน payload attack
      if ((raw as Buffer).length > MAX_MESSAGE_SIZE) return;

      try {
        const data = JSON.parse(raw.toString());

        handleSocketMessage(ws, data);
        handleOrderSocket(ws, data);

      } catch (err) {
        console.error("Invalid message:", err);
      }
    });

    ws.on("close", () => removeClient(ws));

    ws.on("error", () => ws.terminate());
  });

  wss.on("close", () => clearInterval(interval));
}