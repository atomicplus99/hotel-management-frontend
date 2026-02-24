export type RoomType = "single" | "double" | "triple" | "suite";

export type RoomOperationalStatus = "operational" | "cleaning" | "blocked";

export type RoomDisplayStatus = "free" | "occupied" | "due" | "cleaning" | "blocked";

export interface Room {
    id: number;
    number: string;
    type: RoomType;
    operational_status: RoomOperationalStatus;
}
