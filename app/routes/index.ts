import express from "express";
import chat from "./chat.route"
import order from "./order.route"
const router = express.Router();

router.use(chat);
router.use(order);

export default router