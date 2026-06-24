import clsx from "clsx";
import { Pencil, Trash2 } from "lucide-react";
import ThemePreview from "./ThemePreview";

interface ThemeCardProps {
    name: string;

    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
    };

    active?: boolean;
    onToggle?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
}

const ThemeCard = ({
    active = false,
    onToggle,
    onEdit,
    onDelete,
    colors,
}: ThemeCardProps) => {
    return (
        <div className="overflow-hidden rounded-xl border border-secondary bg-background shadow-sm">
            {/* Theme Preview */}
            <ThemePreview colors={colors} />

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-secondary p-4">
                {/* Toggle */}
                <button
                    onClick={onToggle}
                    className={clsx(
                        "relative h-8 w-16 rounded-full transition-all duration-300",
                        active ? "bg-green-600" : "bg-gray-300"
                    )}
                >
                    <span
                        className={clsx(
                            "absolute top-1 h-6 w-6 rounded-full bg-white transition-all duration-300",
                            active ? "left-9" : "left-1"
                        )}
                    />
                </button>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onEdit}
                        className="rounded-md border p-2 hover:bg-gray-100"
                    >
                        <Pencil size={20} />
                    </button>

                    {onDelete && (
                        <button
                            onClick={onDelete}
                            className="rounded-md border p-2 text-red-500 hover:bg-red-50"
                        >
                            <Trash2 size={20} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ThemeCard;