const Sidebar = () => {
    return (
        <aside className="w-64 border-r border-secondary bg-background p-6">
            <ul className="space-y-4">
                <li className="cursor-pointer text-text hover:text-primary">
                    Dashboard
                </li>

                <li className="cursor-pointer text-text hover:text-primary">
                    Products
                </li>

                <li className="cursor-pointer text-text hover:text-primary">
                    Users
                </li>

                <li className="cursor-pointer text-text hover:text-primary">
                    Settings
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;