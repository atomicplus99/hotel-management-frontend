import type { Room, RoomDisplayStatus } from "../types/room";
import type { Stay } from "../../stays/types/stay";

export function getRoomDisplayStatus(room: Room, stays: Stay[]): RoomDisplayStatus {
    if (room.operational_status === "cleaning") return "cleaning";
    if (room.operational_status === "blocked") return "blocked";

    const activeStay = stays.find(s => s.room_id === room.id && s.status === "active");
    if (!activeStay) return "free";

    return new Date() > new Date(activeStay.estimated_check_out) ? "due" : "occupied";
}
