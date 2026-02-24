import type { Customer } from "../types/customer";

export function findOrCreate(document: string, name: string, phone: string,
    current: Customer[]): { customer: Customer; isNew: boolean } {
    if (document) {
        const existing = current.find(c => c.document === document);
        if (existing) return { customer: existing, isNew: false };
    }

    const customer: Customer = {
        id: Date.now(),
        name,
        document: document || null,
        phone: phone || null,
        created_at: new Date().toISOString(),
    };
    return { customer, isNew: true };
}
