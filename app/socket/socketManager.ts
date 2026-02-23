import { WebSocket } from "ws";

const MAX_ROOMS_PER_CLIENT = 20;

// Map<roomId, Set<ws>>
export const rooms = new Map<string, Set<WebSocket>>();

// Map<ws, Set<roomId>>
export const wsRooms = new Map<WebSocket, Set<string>>();

function isValidRoomId(roomId: string) {
  return /^[a-zA-Z0-9_-]{1,50}$/.test(roomId);
}

export function addClientToRoom(ws: WebSocket, roomId: string) {
  if (!isValidRoomId(roomId)) return;

  const joined = wsRooms.get(ws);
  if (!joined) return;

  if (joined.size >= MAX_ROOMS_PER_CLIENT) return;

  if (!rooms.has(roomId)) rooms.set(roomId, new Set());

  const clients = rooms.get(roomId)!;

  if (!clients.has(ws)) {
    clients.add(ws);
    joined.add(roomId);
    console.log(`Client joined room ${roomId}, total: ${clients.size}`);
  }
}

export function removeClientFromRoom(ws: WebSocket, roomId: string) {
  const clients = rooms.get(roomId);
  if (!clients) return;

  clients.delete(ws);
  wsRooms.get(ws)?.delete(roomId);

  if (clients.size === 0) rooms.delete(roomId);
}

export function removeClient(ws: WebSocket) {
  const joinedRooms = wsRooms.get(ws);
  if (!joinedRooms) return;

  joinedRooms.forEach(roomId => {
    const clients = rooms.get(roomId);
    if (!clients) return;

    clients.delete(ws);
    if (clients.size === 0) rooms.delete(roomId);
  });

  wsRooms.delete(ws);
}