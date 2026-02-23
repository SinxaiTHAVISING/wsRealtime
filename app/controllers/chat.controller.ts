import { chatService } from "../services/chat.service.js";
import { Request, Response } from "express";

export const chatController = {

  async getMessages(req:Request<{roomId:string}>, res:Response) {
    try {
      const { roomId } = req.params;

      if (!roomId) {
        return res.status(400).json({ error: "roomId is required" });
      }

      const messages = await chatService.getRoomMessages(roomId);
      res.status(200).json(messages);

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  },

  async createRoom(req:Request, res:Response) {
    try {
      const { name, isGroup, members } = req.body;

      if (!members || !Array.isArray(members)) {
        return res.status(400).json({ error: "members must be an array" });
      }

      const room = await chatService.createRoom({
        name,
        isGroup,
        members
      });

      res.status(201).json(room);

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create room" });
    }
  }

};
