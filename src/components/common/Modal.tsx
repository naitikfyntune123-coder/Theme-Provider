import clsx from "clsx";
import type { ReactNode } from "react";

interface ModalProps {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
}

const Modal = ({
    open,
    title,
    children,
    onClose,
}: ModalProps) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div
                className={clsx(
                    "w-full max-w-lg rounded-xl bg-background shadow-xl"
                )}
            >
                {/* Header */}

                <div className="flex items-center justify-between border-b border-secondary p-5">
                    <h2 className="text-xl font-semibold text-primary">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-xl"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}

                <div className="p-5">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;