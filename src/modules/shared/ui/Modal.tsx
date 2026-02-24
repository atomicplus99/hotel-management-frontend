import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
    title: string;
    onClose: () => void;
    children: ReactNode;
};

export default function Modal({ title, onClose, children }: Props) {
    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="bg-white rounded-2xl w-[500px] max-w-[92vw] max-h-[90vh] overflow-y-auto shadow-2xl"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    onClick={e => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h2 className="text-base font-semibold text-gray-900">{title}</h2>
                        <button
                            className="text-gray-400 hover:text-gray-700 text-xl leading-none"
                            onClick={onClose}
                        >
                            ×
                        </button>
                    </div>
                    <div className="px-6 py-4">{children}</div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
