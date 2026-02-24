import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useApp } from "../../../context/AppContext";
import { getRoomDisplayStatus } from "../domain/room.helpers";
import type { Room, RoomDisplayStatus } from "../types/room";
import RoomCard from "../components/RoomCard";
import CheckInModal from "../components/CheckInModal";
import StayDetailModal from "../components/StayDetailModal";

const STATUS_COLORS: Record<RoomDisplayStatus, string> = {
    free:     "bg-green-500",
    occupied: "bg-blue-500",
    due:      "bg-orange-500",
    cleaning: "bg-purple-500",
    blocked:  "bg-slate-400",
};

const LEGEND: { status: RoomDisplayStatus; label: string }[] = [
    { status: "free",     label: "Libre" },
    { status: "occupied", label: "Ocupado" },
    { status: "due",      label: "Vencido" },
    { status: "cleaning", label: "Limpieza" },
    { status: "blocked",  label: "Bloqueado" },
];

export default function RoomsPage() {
    const { rooms, stays } = useApp();
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [modalType, setModalType] = useState<"checkIn" | "stayDetail" | null>(null);

    const handleRoomClick = (room: Room, displayStatus: RoomDisplayStatus) => {
        if (displayStatus === "blocked") return;
        setSelectedRoom(room);
        setModalType(
            displayStatus === "free" || displayStatus === "cleaning"
                ? "checkIn"
                : "stayDetail",
        );
    };

    const closeModal = () => {
        setSelectedRoom(null);
        setModalType(null);
    };

    return (
        <div className="p-6">
            <div className="flex items-center gap-5 mb-5 text-sm text-gray-600 flex-wrap">
                {LEGEND.map(({ status, label }) => (
                    <span key={status} className="flex items-center gap-1.5">
                        <span className={`${STATUS_COLORS[status]} w-3 h-3 rounded-full inline-block`} />
                        {label}
                    </span>
                ))}
            </div>

            <div
                className="grid gap-3"
                style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}
            >
                {rooms.map(room => {
                    const displayStatus = getRoomDisplayStatus(room, stays);
                    return (
                        <RoomCard
                            key={room.id}
                            room={room}
                            displayStatus={displayStatus}
                            onClick={() => handleRoomClick(room, displayStatus)}
                        />
                    );
                })}
            </div>

            <AnimatePresence>
                {modalType === "checkIn" && selectedRoom && (
                    <CheckInModal room={selectedRoom} onClose={closeModal} />
                )}
                {modalType === "stayDetail" && selectedRoom && (
                    <StayDetailModal room={selectedRoom} onClose={closeModal} />
                )}
            </AnimatePresence>
        </div>
    );
}
