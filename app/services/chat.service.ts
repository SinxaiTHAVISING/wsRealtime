import { chatRepository } from "../repositories/chat.repositorie";
import { CreateMessageDTO, CreateRoomDTO } from "../types/chate";

export const chatService = {
  sendMessage: async ({ userId, roomId, content }: CreateMessageDTO) => {
    return chatRepository.createMessage({ userId, roomId, content });
  },

  getRoomMessages: async (roomId: string) => {
    return chatRepository.getMessagesByRoom(roomId);
  },

  createRoom: async ({ name, isGroup, members }: CreateRoomDTO) => {
    return chatRepository.createRoom({ name, isGroup, members });
  },

  getRoomById: async (roomId: string) => {
    return chatRepository.getRoomById(roomId);
  }
};
