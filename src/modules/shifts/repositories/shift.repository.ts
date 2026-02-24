import type { Shift } from "../types/shift";

export interface ShiftRepository {
    getAll(): Promise<Shift[]>;
}
