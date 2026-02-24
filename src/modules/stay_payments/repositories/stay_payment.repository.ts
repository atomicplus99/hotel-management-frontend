import type { StayPayment } from "../types/stay_payment";

export interface StayPaymentRepository {
    getAll(): Promise<StayPayment[]>;
}
