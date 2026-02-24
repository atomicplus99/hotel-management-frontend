import { motion } from "framer-motion";
import type { Room, RoomDisplayStatus } from "../types/room";

const STATUS_LABELS: Record<RoomDisplayStatus, string> = {
    free:     "Libre",
    occupied: "Ocupado",
    due:      "Vencido",
    cleaning: "Limpieza",
    blocked:  "Bloqueado",
};

const TYPE_LABELS: Record<string, string> = {
    single: "Individual",
    double: "Doble",
    triple: "Triple",
    suite:  "Suite",
};

const STATUS_COLORS: Record<RoomDisplayStatus, string> = {
    free:     "bg-green-500",
    occupied: "bg-blue-500",
    due:      "bg-orange-500",
    cleaning: "bg-purple-500",
    blocked:  "bg-slate-400",
};

type Props = {
    room: Room;
    displayStatus: RoomDisplayStatus;
    onClick: () => void;
};

export default function RoomCard({ room, displayStatus, onClick }: Props) {
    const isBlocked = displayStatus === "blocked";

    return (
        <motion.div
            className={`${STATUS_COLORS[displayStatus]} text-white rounded-2xl p-7 flex flex-col gap-3 select-none ${isBlocked ? "cursor-default opacity-70" : "cursor-pointer"}`}
            onClick={onClick}
            whileHover={isBlocked ? {} : { y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }}
            whileTap={isBlocked ? {} : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
            <div className="text-5xl font-bold leading-none">{room.number}</div>
            <div className="text-base opacity-80">{TYPE_LABELS[room.type]}</div>
            <div className="text-base font-semibold mt-1">{STATUS_LABELS[displayStatus]}</div>
        </motion.div>
    );
}
