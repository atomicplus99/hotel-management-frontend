export type PaymentMethod = "cash" | "card" | "transfer";

export interface StayPayment {
    id: number;
    stay_id: number;
    shift_id: number;
    user_id: number;
    amount: number;
    payment_method: PaymentMethod;
    payment_date: string;
}
