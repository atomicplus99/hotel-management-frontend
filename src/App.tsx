import { useState } from "react";
import { Toaster } from "sonner";
import { AppProvider } from "./context/AppContext";
import AppLayout, { type View } from "./layout/AppLayout";
import RoomsPage from "./modules/rooms/pages/RoomsPage";
import ShiftsPage from "./modules/shifts/pages/ShiftsPage";

function AppContent() {
    const [view, setView] = useState<View>("rooms");

    return (
        <AppLayout activeView={view} onViewChange={setView}>
            {view === "rooms"  && <RoomsPage />}
            {view === "shifts" && <ShiftsPage />}
        </AppLayout>
    );
}

export default function App() {
    return (
        <AppProvider>
            <AppContent />
            <Toaster richColors position="top-right" />
        </AppProvider>
    );
}
