import { useState } from "react";
import { toast } from "sonner";
import type { Room } from "../types/room";
import { useApp } from "../../../context/AppContext";
import type { CheckInData } from "../types/check-in-data";
import type { PaymentMethod } from "../../stay_payments/types/stay_payment";
import Modal from "../../shared/ui/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TYPE_LABELS: Record<string, string> = {
    single: "Individual",
    double: "Doble",
    triple: "Triple",
    suite:  "Suite",
};

function defaultEstimatedCheckOut(): string {
    const d = new Date();
    d.setHours(d.getHours() + 12);
    return d.toISOString().slice(0, 16);
}

type Props = { room: Room; onClose: () => void };

export default function CheckInModal({ room, onClose }: Props) {
    const { checkIn } = useApp();

    const [customerName,      setCustomerName]      = useState("");
    const [customerDocument,  setCustomerDocument]  = useState("");
    const [customerPhone,     setCustomerPhone]     = useState("");
    const [estimatedCheckOut, setEstimatedCheckOut] = useState(defaultEstimatedCheckOut());
    const [totalAmount,       setTotalAmount]       = useState("");
    const [paymentAmount,     setPaymentAmount]     = useState("");
    const [paymentMethod,     setPaymentMethod]     = useState<PaymentMethod>("cash");
    const [error,             setError]             = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!customerName.trim()) {
            setError("El nombre del cliente es obligatorio.");
            return;
        }
        if (!estimatedCheckOut) {
            setError("La fecha de salida estimada es obligatoria.");
            return;
        }
        const total = parseFloat(totalAmount);
        if (!totalAmount || total <= 0) {
            setError("El monto total debe ser mayor a 0.");
            return;
        }

        const data: CheckInData = {
            customerName:     customerName.trim(),
            customerDocument: customerDocument.trim(),
            customerPhone:    customerPhone.trim(),
            estimatedCheckOut: new Date(estimatedCheckOut).toISOString(),
            totalAmount:      total,
            paymentAmount:    parseFloat(paymentAmount) || 0,
            paymentMethod,
        };
        checkIn(room.id, data);
        toast.success(`Check-in registrado — Hab. ${room.number}`);
        onClose();
    };

    return (
        <Modal
            title={`Check-in — Hab. ${room.number} · ${TYPE_LABELS[room.type]}`}
            onClose={onClose}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <section className="flex flex-col gap-3">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                        Datos del huésped
                    </h3>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="customerName">Nombre *</Label>
                        <Input
                            id="customerName"
                            type="text"
                            value={customerName}
                            onChange={e => setCustomerName(e.target.value)}
                            placeholder="Nombre completo"
                            autoFocus
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="customerDocument">Documento</Label>
                            <Input
                                id="customerDocument"
                                type="text"
                                value={customerDocument}
                                onChange={e => setCustomerDocument(e.target.value)}
                                placeholder="DNI / Pasaporte"
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="customerPhone">Teléfono</Label>
                            <Input
                                id="customerPhone"
                                type="text"
                                value={customerPhone}
                                onChange={e => setCustomerPhone(e.target.value)}
                                placeholder="Teléfono"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex flex-col gap-3">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                        Estancia
                    </h3>
                    <div className="flex gap-3">
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="estimatedCheckOut">Salida estimada *</Label>
                            <Input
                                id="estimatedCheckOut"
                                type="datetime-local"
                                value={estimatedCheckOut}
                                onChange={e => setEstimatedCheckOut(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="totalAmount">Monto total *</Label>
                            <Input
                                id="totalAmount"
                                type="number"
                                value={totalAmount}
                                onChange={e => setTotalAmount(e.target.value)}
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex flex-col gap-3">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                        Pago inicial
                    </h3>
                    <div className="flex gap-3">
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="paymentAmount">Monto a cobrar</Label>
                            <Input
                                id="paymentAmount"
                                type="number"
                                value={paymentAmount}
                                onChange={e => setPaymentAmount(e.target.value)}
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                        </div>
                        <div className="flex flex-col gap-1.5 flex-1">
                            <Label htmlFor="paymentMethod">Método</Label>
                            <select
                                id="paymentMethod"
                                value={paymentMethod}
                                onChange={e => setPaymentMethod(e.target.value as PaymentMethod)}
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <option value="cash">Efectivo</option>
                                <option value="card">Tarjeta</option>
                                <option value="transfer">Transferencia</option>
                            </select>
                        </div>
                    </div>
                </section>

                {error && (
                    <p className="text-red-500 text-sm bg-red-50 rounded-lg px-3 py-2">{error}</p>
                )}

                <div className="flex gap-3 justify-end">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit">
                        Confirmar check-in
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
