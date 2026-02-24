import type { StayPayment } from "../types/stay_payment";
import type { StayPaymentRepository } from "./stay_payment.repository";

function minutesAgo(m: number): string {
    const d = new Date();
    d.setMinutes(d.getMinutes() - m);
    return d.toISOString();
}

export class MockStayPaymentRepository implements StayPaymentRepository {
    getInitialData(): StayPayment[] {
        return [
            {
                id: 1,
                stay_id: 1,
                shift_id: 1,
                user_id: 1,
                amount: 40,
                payment_method: "cash",
                payment_date: minutesAgo(85),
            },
        ];
    }

    async getAll(): Promise<StayPayment[]> {
        return this.getInitialData();
    }
}

export const mockStayPaymentRepository = new MockStayPaymentRepository();
