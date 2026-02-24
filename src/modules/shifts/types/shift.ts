export interface Shift {
    id: number;
    opening_user_id: number;
    closing_user_id: number | null;
    opening_datetime: string;
    closing_datetime: string | null;
    expected_amount: number;
    actual_amount: number | null;
    difference: number | null;
}
