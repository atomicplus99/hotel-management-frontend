import type { Shift } from "../types/shift";
import type { StayPayment } from "../../stay_payments/types/stay_payment";

export function buildShift(): Shift {
    return {
        id: Date.now(),
        opening_user_id: 1,
        closing_user_id: null,
        opening_datetime: new Date().toISOString(),
        closing_datetime: null,
        expected_amount: 0,
        actual_amount: null,
        difference: null,
    };
}

export function closeShift(shift: Shift, actualAmount: number, payments: StayPayment[]): Shift {
    const expected = payments
        .filter(p => p.shift_id === shift.id)
        .reduce((sum, p) => sum + p.amount, 0);

    return {
        ...shift,
        closing_user_id: 1,
        closing_datetime: new Date().toISOString(),
        expected_amount: expected,
        actual_amount: actualAmount,
        difference: actualAmount - expected,
    };
}
