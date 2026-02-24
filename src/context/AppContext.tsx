import { createContext, useContext, useState, type ReactNode } from "react";
import type { Room } from "../modules/rooms/types/room";
import type { CheckInData } from "../modules/rooms/types/check-in-data";
import type { Customer } from "../modules/customers/types/customer";
import type { Shift } from "../modules/shifts/types/shift";
import type { Stay } from "../modules/stays/types/stay";
import type { StayPayment, PaymentMethod } from "../modules/stay_payments/types/stay_payment";

import { mockRoomRepository } from "../modules/rooms/repositories/room.repository.mock";
import { mockCustomerRepository } from "../modules/customers/repositories/customer.repository.mock";
import { mockStayRepository } from "../modules/stays/repositories/stay.repository.mock";
import { mockShiftRepository } from "../modules/shifts/repositories/shift.repository.mock";
import { mockStayPaymentRepository } from "../modules/stay_payments/repositories/stay_payment.repository.mock";

import * as customerService from "../modules/customers/services/customer.service";
import * as stayService from "../modules/stays/services/stay.service";
import * as shiftService from "../modules/shifts/services/shift.service";
import * as stayPaymentService from "../modules/stay_payments/services/stay_payment.service";

export interface AppContextType {
    rooms: Room[];
    customers: Customer[];
    shifts: Shift[];
    stays: Stay[];
    payments: StayPayment[];
    currentShift: Shift | null;
    checkIn: (roomId: number, data: CheckInData) => void;
    checkOut: (stayId: number) => void;
    addPayment: (stayId: number, amount: number, paymentMethod: PaymentMethod) => void;
    openShift: () => void;
    closeShift: (actualAmount: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
    const [rooms]    = useState<Room[]>(mockRoomRepository.getInitialData());
    const [customers, setCustomers] = useState<Customer[]>(mockCustomerRepository.getInitialData());
    const [shifts,    setShifts]    = useState<Shift[]>(mockShiftRepository.getInitialData());
    const [stays,     setStays]     = useState<Stay[]>(mockStayRepository.getInitialData());
    const [payments,  setPayments]  = useState<StayPayment[]>(mockStayPaymentRepository.getInitialData());

    const currentShift = shifts.find(s => s.closing_datetime === null) ?? null;

    const checkIn = (roomId: number, data: CheckInData) => {
        const shiftId = currentShift?.id ?? 1;

        const { customer, isNew } = customerService.findOrCreate(
            data.customerDocument,
            data.customerName,
            data.customerPhone,
            customers,
        );
        if (isNew) setCustomers(prev => [...prev, customer]);

        const newStay = stayService.buildStay({
            roomId,
            customerId: customer.id,
            shiftId,
            estimatedCheckOut: data.estimatedCheckOut,
            totalAmount: data.totalAmount,
        });
        setStays(prev => [...prev, newStay]);

        if (data.paymentAmount > 0) {
            const newPayment = stayPaymentService.buildPayment({
                stayId: newStay.id,
                shiftId,
                amount: data.paymentAmount,
                paymentMethod: data.paymentMethod,
            });
            setPayments(prev => [...prev, newPayment]);
        }
    };

    const checkOut = (stayId: number) => {
        setStays(stayService.checkOut(stayId, stays));
    };

    const addPayment = (stayId: number, amount: number, paymentMethod: PaymentMethod) => {
        const newPayment = stayPaymentService.buildPayment({
            stayId,
            shiftId: currentShift?.id ?? 1,
            amount,
            paymentMethod,
        });
        setPayments(prev => [...prev, newPayment]);
    };

    const openShift = () => {
        setShifts(prev => [...prev, shiftService.buildShift()]);
    };

    const closeShift = (actualAmount: number) => {
        if (!currentShift) return;
        const closed = shiftService.closeShift(currentShift, actualAmount, payments);
        setShifts(prev => prev.map(s => s.id === closed.id ? closed : s));
    };

    return (
        <AppContext.Provider
            value={{
                rooms, customers, shifts, stays, payments, currentShift,
                checkIn, checkOut, addPayment, openShift, closeShift,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp(): AppContextType {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error("useApp must be used within AppProvider");
    return ctx;
}
