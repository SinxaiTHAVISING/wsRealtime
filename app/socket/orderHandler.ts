import { WebSocket } from "ws";
import { addClientToRoom, removeClient } from "./socketManager";

export function handleOrderSocket(ws: WebSocket, message: any) {
  const { type, storeId } = message;

  switch (type) {

    case "JOIN_STORE":

      if (!storeId){
console.log("storeId is not found")
        return;
      }
        
      const roomId = `${storeId}`;
      addClientToRoom(ws, roomId);

      console.log(`Store joined room: ${roomId}`);
      break;

    case "LEAVE_STORE":
      removeClient(ws);
      break;
  }
}
