import type { Customer } from "../types/customer";

export interface CustomerRepository {
    getAll(): Promise<Customer[]>;
}
