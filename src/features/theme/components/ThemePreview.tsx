interface ThemePreviewProps {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
    };
}

const ThemePreview = ({ colors }: ThemePreviewProps) => {
    const previewCards = [
        {
            label: "Primary",
            color: colors.primary,
            translate: "translate(-60px, -25px) rotate(-24deg)",
            width: "w-28",
            textColor: "text-white",
            border: "",
        },
        {
            label: "Secondary",
            color: colors.secondary,
            translate: "translate(-20px, -10px) rotate(-10deg)",
            width: "w-28",
            textColor: "text-white",
            border: "",
        },
        {
            label: "Background",
            color: colors.background,
            translate: "translate(20px, 5px) rotate(8deg)",
            width: "w-28",
            textColor: "",
            border: "border border-gray-300",
        },
        {
            label: "Text",
            color: colors.text,
            translate: "translate(65px, 35px) rotate(24deg)",
            width: "w-32",
            textColor: "text-white",
            border: "border-4 border-white",
        },
    ];

    return (
        <div
            className="relative flex h-64 items-center justify-center overflow-hidden"
            style={{ background: colors.background }}
        >
            {previewCards.map((card) => (
                <div
                    key={card.label}
                    className={`absolute h-40 ${card.width} rounded-2xl shadow-lg transition-all ${card.border}`}
                    style={{
                        background: card.color,
                        transform: card.translate,
                    }}
                >
                    <span
                        className={`absolute left-0 w-full text-center text-xs font-semibold ${card.textColor}`}
                        style={
                            card.label === "Background"
                                ? { color: colors.text }
                                : undefined
                        }
                    >
                        {card.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default ThemePreview;