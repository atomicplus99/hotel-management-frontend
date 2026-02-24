import type { Room } from "../types/room";

export interface RoomRepository {
    getAll(): Promise<Room[]>;
}