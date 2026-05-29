import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export const LandingLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 font-sans">
            <Header />

            <main className="flex-1 w-full pt-14">
                <Outlet />
            </main>
        </div>
    );
};
