import type { Stay } from "../types/stay";

export interface StayRepository {
    getAll(): Promise<Stay[]>;
}
