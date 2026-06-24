import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import type { ReactNode } from "react";

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />

            <div className="flex">
                <Sidebar />

                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;