// import { useTheme } from "../../hooks";
import { themes } from "../../theme";

const Navbar = () => {
    // const { theme } = useTheme();

    return (
        <header className="flex h-16 items-center justify-between border-b border-secondary bg-background px-6">
            <h1 className="text-2xl font-bold text-primary">
                Theme Provider
            </h1>

            <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-text">
                    {/* {theme.name} */}
                </span>

                {themes.map((item) => (
                    <div
                        key={item.name}
                        // onClick={() => setTheme(item)}
                        className="rounded-md bg-primary px-8 py-4 text-sm text-white hover:opacity-80"
                    >
                        {/* {item.name} */}
                    </div>
                ))}

            </div>
        </header>
    );
};

export default Navbar;