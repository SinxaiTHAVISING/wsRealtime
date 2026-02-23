import { prisma } from "../lib/prisma";
import { broadcastToRoom } from "../socket/broadcaster";

export const orderService = {
  async createOrder(data: any, ) {
    const order = await prisma.order.create({
      data,
    });
    console.log("Broadcast to store:", order.storeId);

    // 🔥 ส่ง realtime ไปหน้าร้าน
    broadcastToRoom(`${order.storeId}`, {
      type: "NEW_ORDER",
      data: order,
    });

    return order;
  },
};
