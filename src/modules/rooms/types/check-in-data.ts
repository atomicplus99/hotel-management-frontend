import type { PaymentMethod } from "../../stay_payments/types/stay_payment";

export interface CheckInData {
    customerName: string;
    customerDocument: string;
    customerPhone: string;
    estimatedCheckOut: string;
    totalAmount: number;
    paymentAmount: number;
    paymentMethod: PaymentMethod;
}
