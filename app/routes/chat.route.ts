import express from "express";
import { chatController } from "../controllers/chat.controller.js";

const router = express.Router();

router.get("/:roomId/messages", chatController.getMessages);
router.post("/room", chatController.createRoom);

export default router;
