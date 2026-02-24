import type { Stay } from "../types/stay";
import type { StayRepository } from "./stay.repository";

function hoursFromNow(h: number): string {
    const d = new Date();
    d.setHours(d.getHours() + h);
    return d.toISOString();
}

function daysAgo(n: number): string {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
}

function minutesAgo(m: number): string {
    const d = new Date();
    d.setMinutes(d.getMinutes() - m);
    return d.toISOString();
}

export class MockStayRepository implements StayRepository {
    getInitialData(): Stay[] {
        return [
            {
                id: 1,
                room_id: 2,
                customer_id: 1,
                shift_id: 1,
                check_in: minutesAgo(90),
                estimated_check_out: hoursFromNow(10),
                actual_check_out: null,
                status: "active",
                total_amount: 80,
                created_by: 1,
            },
            {
                id: 2,
                room_id: 3,
                customer_id: 2,
                shift_id: 1,
                check_in: daysAgo(1),
                estimated_check_out: minutesAgo(30),
                actual_check_out: null,
                status: "active",
                total_amount: 50,
                created_by: 1,
            },
        ];
    }

    async getAll(): Promise<Stay[]> {
        return this.getInitialData();
    }
}

export const mockStayRepository = new MockStayRepository();
