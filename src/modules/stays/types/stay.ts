export type StayStatus = "active" | "checked_out";

export interface Stay {
    id: number;
    room_id: number;
    customer_id: number;
    shift_id: number;
    check_in: string;
    estimated_check_out: string;
    actual_check_out: string | null;
    status: StayStatus;
    total_amount: number;
    created_by: number;
}
