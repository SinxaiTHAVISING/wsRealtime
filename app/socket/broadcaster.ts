import { WebSocket } from "ws";
import { rooms } from "./socketManager.js";

export function broadcastToRoom(roomId: string, payload: any) {
  const clients = rooms.get(roomId);
  if (!clients) return;

  const message = JSON.stringify(payload);

  clients.forEach(client => {
    if (client.readyState !== WebSocket.OPEN) {
      client.terminate();
      return;
    }

    try {
      client.send(message);
    } catch {
      client.terminate();
    }
  });
}