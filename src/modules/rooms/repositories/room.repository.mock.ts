import type { Room } from "../types/room";
import type { RoomRepository } from "./room.repository";

export class MockRoomRepository implements RoomRepository {
    getInitialData(): Room[] {
        return [
            { id: 1,  number: "101", type: "single", operational_status: "operational" },
            { id: 2,  number: "102", type: "double", operational_status: "operational" },
            { id: 3,  number: "103", type: "single", operational_status: "operational" },
            { id: 4,  number: "104", type: "double", operational_status: "cleaning"    },
            { id: 5,  number: "105", type: "triple", operational_status: "operational" },
            { id: 6,  number: "106", type: "single", operational_status: "blocked"     },
            { id: 7,  number: "107", type: "double", operational_status: "operational" },
            { id: 8,  number: "108", type: "single", operational_status: "operational" },
            { id: 9,  number: "109", type: "triple", operational_status: "operational" },
            { id: 10, number: "110", type: "suite",  operational_status: "operational" },
            { id: 11, number: "111", type: "single", operational_status: "operational" },
            { id: 12, number: "112", type: "double", operational_status: "operational" },
        ];
    }

    async getAll(): Promise<Room[]> {
        return this.getInitialData();
    }
}

export const mockRoomRepository = new MockRoomRepository();
