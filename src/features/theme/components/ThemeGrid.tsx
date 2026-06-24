import { ThemeCard } from ".";
import { useTheme } from "../../../hooks";
import { useState } from "react";
import { Modal } from "../../../components/common";
import { type Theme } from "../../../theme";


const ThemeGrid = () => {
    const [open, setOpen] = useState(false);
    const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
    const [editingTheme, setEditingTheme] = useState<Theme | null>(null);
    const {
        themes,
        theme,
        setTheme,
        updateTheme,
    } = useTheme();

    const handleSave = () => {
        if (!editingTheme) return;

        updateTheme(editingTheme);

        setSelectedTheme(editingTheme);
        setEditingTheme(null);

        setOpen(false);
    };


    const updateColor = (
        key: keyof Theme["colors"],
        value: string
    ) => {
        if (!editingTheme) return;

        setEditingTheme({
            ...editingTheme,
            colors: {
                ...editingTheme.colors,
                [key]: value,
            },
        });
    };



    return (
        <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {themes.map((item) => (
                    <ThemeCard
                        key={item.name}
                        name={item.name}
                        colors={item.colors}
                        active={theme.name === item.name}
                        onToggle={() => setTheme(item)}
                        onEdit={() => {
                            setSelectedTheme(item)
                            setEditingTheme(structuredClone(item))
                            setOpen(true)
                        }}
                    />
                ))}
            </div>

            <Modal
                open={open}
                title={`Edit ${selectedTheme?.name ?? ""} Theme`}
                onClose={() => setOpen(false)}
            >
                {editingTheme && (
                    <div className="space-y-5">
                        <div>
                            <label className="mb-2 block font-medium">
                                Primary Color
                            </label>

                            <input
                                type="color"
                                value={editingTheme.colors.primary}
                                onChange={(e) =>
                                    updateColor("primary", e.target.value)
                                }
                                className="h-12 w-full cursor-pointer"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium">
                                Secondary Color
                            </label>

                            <input
                                type="color"
                                value={editingTheme.colors.secondary}
                                onChange={(e) =>
                                    updateColor("secondary", e.target.value)
                                }
                                className="h-12 w-full cursor-pointer"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium">
                                Background Color
                            </label>

                            <input
                                type="color"
                                value={editingTheme.colors.background}
                                onChange={(e) =>
                                    updateColor("background", e.target.value)
                                }
                                className="h-12 w-full cursor-pointer"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium">
                                Text Color
                            </label>

                            <input
                                type="color"
                                value={editingTheme.colors.text}
                                onChange={(e) =>
                                    updateColor("text", e.target.value)
                                }
                                className="h-12 w-full cursor-pointer"
                            />
                        </div>

                        {/* Live Preview */}

                        {/* <div
                            className="rounded-xl border p-5"
                            style={{
                                background: editingTheme.colors.background,
                                borderColor: editingTheme.colors.secondary,
                            }}
                        >
                            <h3
                                style={{
                                    color: editingTheme.colors.primary,
                                }}
                                className="mb-2 text-xl font-bold"
                            >
                                Live Preview
                            </h3>

                            <p
                                style={{
                                    color: editingTheme.colors.text,
                                }}
                            >
                                This preview updates instantly as you edit colors.
                            </p>
                        </div> */}

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setEditingTheme(null)
                                    setOpen(false)
                                }}
                                className="rounded-lg border border-secondary px-4 py-2"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSave}
                                className="rounded-lg bg-primary px-4 py-2 text-white"
                            >
                                Save Theme
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default ThemeGrid;


