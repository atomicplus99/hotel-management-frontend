import type { Shift } from "../types/shift";
import type { ShiftRepository } from "./shift.repository";

export class MockShiftRepository implements ShiftRepository {
    getInitialData(): Shift[] {
        return [
            {
                id: 1,
                opening_user_id: 1,
                closing_user_id: null,
                opening_datetime: new Date().toISOString(),
                closing_datetime: null,
                expected_amount: 0,
                actual_amount: null,
                difference: null,
            },
        ];
    }

    async getAll(): Promise<Shift[]> {
        return this.getInitialData();
    }
}

export const mockShiftRepository = new MockShiftRepository();
