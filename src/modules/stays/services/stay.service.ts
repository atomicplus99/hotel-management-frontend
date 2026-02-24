import type { Stay } from "../types/stay";

interface BuildStayParams {
    roomId: number;
    customerId: number;
    shiftId: number;
    estimatedCheckOut: string;
    totalAmount: number;
}

export function buildStay(params: BuildStayParams): Stay {
    return {
        id: Date.now() + 1,
        room_id: params.roomId,
        customer_id: params.customerId,
        shift_id: params.shiftId,
        check_in: new Date().toISOString(),
        estimated_check_out: params.estimatedCheckOut,
        actual_check_out: null,
        status: "active",
        total_amount: params.totalAmount,
        created_by: 1,
    };
}

export function checkOut(stayId: number, current: Stay[]): Stay[] {
    return current.map(s =>
        s.id === stayId
            ? { ...s, actual_check_out: new Date().toISOString(), status: "checked_out" as const }
            : s,
    );
}
