import type { Customer } from "../types/customer";
import type { CustomerRepository } from "./customer.repository";

function daysAgo(n: number): string {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
}

export class MockCustomerRepository implements CustomerRepository {
    getInitialData(): Customer[] {
        return [
            { id: 1, name: "María García", document: "12345678", phone: "555-1234", created_at: daysAgo(1) },
            { id: 2, name: "Juan López",   document: "87654321", phone: "555-5678", created_at: daysAgo(1) },
        ];
    }

    async getAll(): Promise<Customer[]> {
        return this.getInitialData();
    }
}

export const mockCustomerRepository = new MockCustomerRepository();
