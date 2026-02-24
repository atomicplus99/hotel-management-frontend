import type { StayPayment, PaymentMethod } from "../types/stay_payment";

interface BuildPaymentParams {
    stayId: number;
    shiftId: number;
    amount: number;
    paymentMethod: PaymentMethod;
}

export function buildPayment(params: BuildPaymentParams): StayPayment {
    return {
        id: Date.now() + 2,
        stay_id: params.stayId,
        shift_id: params.shiftId,
        user_id: 1,
        amount: params.amount,
        payment_method: params.paymentMethod,
        payment_date: new Date().toISOString(),
    };
}
