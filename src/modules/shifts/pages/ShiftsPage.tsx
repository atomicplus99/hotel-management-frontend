import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../../../context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function fmt(iso: string): string {
    return new Date(iso).toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" });
}

export default function ShiftsPage() {
    const { currentShift, shifts, payments, stays, customers, openShift, closeShift } = useApp();

    const [actualAmount,  setActualAmount]  = useState("");
    const [showCloseForm, setShowCloseForm] = useState(false);

    const currentPayments = currentShift
        ? payments.filter(p => p.shift_id === currentShift.id)
        : [];
    const currentTotal = currentPayments.reduce((sum, p) => sum + p.amount, 0);
    const currentStays = currentShift
        ? stays.filter(s => s.shift_id === currentShift.id)
        : [];

    const handleClose = (e: React.FormEvent) => {
        e.preventDefault();
        closeShift(parseFloat(actualAmount) || 0);
        toast.success("Turno cerrado");
        setActualAmount("");
        setShowCloseForm(false);
    };

    const closedShifts = shifts
        .filter(s => s.closing_datetime !== null)
        .slice()
        .reverse();

    return (
        <div className="p-6 flex flex-col gap-6 max-w-2xl">
            <h2 className="text-lg font-semibold text-gray-900">Gestión de Turno</h2>

            {currentShift ? (
                <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Turno actual</h3>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Abierto</Badge>
                    </div>

                    <div className="flex flex-col gap-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Apertura</span>
                            <span>{fmt(currentShift.opening_datetime)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Check-ins</span>
                            <span>{currentStays.length}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Total cobrado</span>
                            <span className="font-semibold text-base">S/ {currentTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    {currentPayments.length > 0 && (
                        <>
                            <Separator />
                            <div className="flex flex-col gap-2">
                                <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                                    Pagos del turno
                                </p>
                                {currentPayments.map(p => {
                                    const stay     = stays.find(s => s.id === p.stay_id);
                                    const customer = stay ? customers.find(c => c.id === stay.customer_id) : null;
                                    const method   =
                                        p.payment_method === "cash"     ? "Efectivo"      :
                                        p.payment_method === "card"     ? "Tarjeta"       :
                                        "Transferencia";
                                    return (
                                        <div key={p.id} className="flex items-center gap-3 text-sm py-1 px-2 bg-gray-50 rounded-lg">
                                            <span className="flex-1 text-gray-700">{customer?.name ?? "—"}</span>
                                            <span className="text-gray-500">{method}</span>
                                            <span className="font-medium">S/ {p.amount.toFixed(2)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    <Separator />

                    {!showCloseForm ? (
                        <Button variant="outline" onClick={() => setShowCloseForm(true)}>
                            Cerrar turno
                        </Button>
                    ) : (
                        <form onSubmit={handleClose} className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1.5">
                                <Label htmlFor="actualAmount">Monto en caja (efectivo contado)</Label>
                                <Input
                                    id="actualAmount"
                                    type="number"
                                    value={actualAmount}
                                    onChange={e => setActualAmount(e.target.value)}
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                    autoFocus
                                />
                            </div>
                            <div className="flex gap-3 justify-end">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setShowCloseForm(false)}
                                >
                                    Cancelar
                                </Button>
                                <Button type="submit">Confirmar cierre</Button>
                            </div>
                        </form>
                    )}
                </div>
            ) : (
                <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-4 items-center text-center">
                    <p className="text-gray-500">No hay un turno abierto.</p>
                    <Button onClick={() => { openShift(); toast.success("Turno abierto"); }}>
                        Abrir turno
                    </Button>
                </div>
            )}

            {closedShifts.length > 0 && (
                <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-gray-700">Historial</h3>
                    {closedShifts.map(shift => {
                        const diff = shift.difference ?? 0;
                        return (
                            <div key={shift.id} className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-2 text-sm">
                                <div className="flex items-center gap-2 text-gray-600">
                                    <span>{fmt(shift.opening_datetime)}</span>
                                    <span className="text-gray-400">→</span>
                                    <span>{shift.closing_datetime ? fmt(shift.closing_datetime) : "—"}</span>
                                </div>
                                <div className="flex gap-4">
                                    <span>Esperado <strong>S/ {shift.expected_amount.toFixed(2)}</strong></span>
                                    <span>Real <strong>S/ {(shift.actual_amount ?? 0).toFixed(2)}</strong></span>
                                    <span className={diff >= 0 ? "text-green-600" : "text-red-600"}>
                                        Diferencia <strong>S/ {diff.toFixed(2)}</strong>
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
