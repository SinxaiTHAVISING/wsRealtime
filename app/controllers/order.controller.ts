import { orderService } from "../services/order.service.js";
import { Request,Response } from "express";
export async function createOrder(req: Request, res: Response) {
  const order = await orderService.createOrder(req.body);
  res.json(order);
}
