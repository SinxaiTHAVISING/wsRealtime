import {prisma} from "../lib/prisma"
import { CreateMessageDTO, CreateRoomDTO } from "../types/chate";

export const chatRepository = {
  async createMessage({ userId, roomId, content }:CreateMessageDTO) {
    return prisma.message.create({
      data: { userId, roomId, content },
      include: { user: true }
    });
  },

  async getMessagesByRoom(roomId:string) {
    return prisma.message.findMany({
      where: { roomId },
      include: { user: true },
      orderBy: { createdAt: "asc" }
    });
  },

  async createRoom({ name, isGroup, members }:CreateRoomDTO) {
    const room = await prisma.room.create({
      data: {
        name,
        isGroup,
        members: {
          create: members.map(userId => ({ userId }))
        }
      },
      include: { members: true }
    });
    return room;
  },

  async getRoomById(roomId:string) {
    return prisma.room.findUnique({
      where: { id: roomId },
      include: { members: { include: { user: true } } }
    });
  }
};
