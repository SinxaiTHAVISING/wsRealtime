import { WebSocket } from "ws";
import { addClientToRoom } from "./socketManager";
import { broadcastToRoom } from "./broadcaster";
import { chatService } from "../services/chat.service";

const MESSAGE_INTERVAL_MS = 200;

export async function handleSocketMessage(ws: WebSocket, raw: any) {
  if (typeof raw !== "object" || !raw.type) return;

  const { type, roomId, userId, content } = raw;
  if (!roomId) return;

  // 🛑 rate limit กัน spam
  const now = Date.now();
  const last = (ws as any).lastMessageTime || 0;
  if (now - last < MESSAGE_INTERVAL_MS) return;
  (ws as any).lastMessageTime = now;

  if (type === "JOIN") {
    addClientToRoom(ws, roomId);
    return;
  }

  if (type === "MESSAGE") {
    if (!userId || !content) return;

    try {
      const saved = await chatService.sendMessage({
        userId,
        roomId,
        content,
      });

      broadcastToRoom(roomId, {
        type: "MESSAGE",
        data: saved,
      });
    } catch (err) {
      console.error("Save message failed:", err);
    }
  }
}