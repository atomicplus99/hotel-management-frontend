import type { ReactNode } from "react";
import { useApp } from "../context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export type View = "rooms" | "shifts";

type Props = {
    activeView: View;
    onViewChange: (view: View) => void;
    children: ReactNode;
};

export default function AppLayout({ activeView, onViewChange, children }: Props) {
    const { currentShift, openShift } = useApp();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="sticky top-0 z-40 flex items-center gap-5 px-6 h-14 bg-white border-b border-gray-200 shadow-sm">
                <div className="font-bold text-gray-900 text-base mr-2">Hostal Manager</div>
                <nav className="flex items-center gap-1 flex-1">
                    <Button
                        variant={activeView === "rooms" ? "secondary" : "ghost"}
                        size="sm"
                        onClick={() => onViewChange("rooms")}
                    >
                        Habitaciones
                    </Button>
                    <Button
                        variant={activeView === "shifts" ? "secondary" : "ghost"}
                        size="sm"
                        onClick={() => onViewChange("shifts")}
                    >
                        Turno
                    </Button>
                </nav>
                <div>
                    {currentShift ? (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Turno abierto
                        </Badge>
                    ) : (
                        <Button
                            size="sm"
                            onClick={() => { openShift(); toast.success("Turno abierto"); }}
                        >
                            Abrir turno
                        </Button>
                    )}
                </div>
            </header>
            <main className="flex-1">{children}</main>
        </div>
    );
}
