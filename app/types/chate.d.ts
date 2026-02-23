
export interface CreateMessageDTO {
  userId: string;
  roomId: string;
  content: string;
}

export interface CreateRoomDTO {
  name?: string;
  isGroup: boolean;
  members: string[];
}
