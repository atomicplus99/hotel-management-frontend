import { useState } from "react";
import { toast } from "sonner";
import type { Room } from "../types/room";
import { useApp } from "../../../context/AppContext";
import type { PaymentMethod } from "../../stay_payments/types/stay_payment";
import Modal from "../../shared/ui/Modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

const TYPE_LABELS: Record<string, string> = {
    single: "Individual",
    double: "Doble",
    triple: "Triple",
    suite:  "Suite",
};

const METHOD_LABELS: Record<PaymentMethod, string> = {
    cash:     "Efectivo",
    card:     "Tarjeta",
    transfer: "Transferencia",
};

function fmt(iso: string): string {
    return new Date(iso).toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" });
}

type Props = { room: Room; onClose: () => void };

export default function StayDetailModal({ room, onClose }: Props) {
    const { stays, customers, payments, checkOut, addPayment } = useApp();

    const [showPayForm, setShowPayForm] = useState(false);
    const [payAmount,   setPayAmount]   = useState("");
    const [payMethod,   setPayMethod]   = useState<PaymentMethod>("cash");

    const stay = stays.find(s => s.room_id === room.id && s.status === "active");
    if (!stay) return null;

    const customer     = customers.find(c => c.id === stay.customer_id);
    const stayPayments = payments.filter(p => p.stay_id === stay.id);
    const totalPaid    = stayPayments.reduce((sum, p) => sum + p.amount, 0);
    const pending      = stay.total_amount - totalPaid;
    const isDue        = new Date() > new Date(stay.estimated_check_out);

    const handleCheckOut = () => {
        checkOut(stay.id);
        toast.success(`Check-out — Hab. ${room.number}`);
        onClose();
    };

    const handleAddPayment = (e: React.FormEvent) => {
        e.preventDefault();
        const amount = parseFloat(payAmount);
        if (amount > 0) {
            addPayment(stay.id, amount, payMethod);
            toast.success(`Pago registrado — S/ ${amount.toFixed(2)}`);
            setPayAmount("");
            setShowPayForm(false);
        }
    };

    return (
        <Modal
            title={`Hab. ${room.number} · ${TYPE_LABELS[room.type]}`}
            onClose={onClose}
        >
            <div className="flex flex-col gap-5">
                <section className="flex flex-col gap-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">Huésped</h3>
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                        <span className="text-gray-500">Nombre</span>
                        <span>{customer?.name ?? "—"}</span>
                        <span className="text-gray-500">Documento</span>
                        <span>{customer?.document ?? "—"}</span>
                        <span className="text-gray-500">Teléfono</span>
                        <span>{customer?.phone ?? "—"}</span>
                    </div>
                </section>

                <Separator />

                <section className="flex flex-col gap-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">Estancia</h3>
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                        <span className="text-gray-500">Check-in</span>
                        <span>{fmt(stay.check_in)}</span>
                        <span className="text-gray-500">Salida estimada</span>
                        <span className="flex items-center gap-2">
                            <span className={isDue ? "text-orange-600 font-medium" : ""}>
                                {fmt(stay.estimated_check_out)}
                            </span>
                            {isDue && (
                                <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                                    VENCIDO
                                </Badge>
                            )}
                        </span>
                    </div>
                </section>

                <Separator />

                <section className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-[11px] font-bold uppercase tracking-wide text-gray-400">Pagos</h3>
                        <div className="flex gap-3 text-sm">
                            <span>Total <strong>S/ {stay.total_amount.toFixed(2)}</strong></span>
                            <span>Pagado <strong>S/ {totalPaid.toFixed(2)}</strong></span>
                            <span className={pending > 0 ? "text-orange-600" : "text-green-600"}>
                                Pendiente <strong>S/ {pending.toFixed(2)}</strong>
                            </span>
                        </div>
                    </div>

                    {stayPayments.length > 0 && (
                        <ul className="flex flex-col gap-1">
                            {stayPayments.map(p => (
                                <li key={p.id} className="flex items-center gap-3 text-sm py-1 px-2 bg-gray-50 rounded-lg">
                                    <span className="text-gray-500 flex-1">{fmt(p.payment_date)}</span>
                                    <span className="text-gray-600">{METHOD_LABELS[p.payment_method]}</span>
                                    <span className="font-medium">S/ {p.amount.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {!showPayForm ? (
                        <Button variant="outline" size="sm" onClick={() => setShowPayForm(true)}>
                            + Registrar pago
                        </Button>
                    ) : (
                        <form onSubmit={handleAddPayment} className="flex gap-2 items-center">
                            <Input
                                type="number"
                                value={payAmount}
                                onChange={e => setPayAmount(e.target.value)}
                                placeholder="Monto"
                                min="0.01"
                                step="0.01"
                                className="w-28"
                                autoFocus
                            />
                            <select
                                value={payMethod}
                                onChange={e => setPayMethod(e.target.value as PaymentMethod)}
                                className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <option value="cash">Efectivo</option>
                                <option value="card">Tarjeta</option>
                                <option value="transfer">Transferencia</option>
                            </select>
                            <Button type="submit" size="sm">Cobrar</Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowPayForm(false)}
                            >
                                ×
                            </Button>
                        </form>
                    )}
                </section>

                <div className="flex gap-3 justify-end pt-1">
                    <Button variant="ghost" onClick={onClose}>Cerrar</Button>
                    <Button variant="destructive" onClick={handleCheckOut}>
                        Check-out
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
