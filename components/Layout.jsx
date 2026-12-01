import { Link } from "react-router-dom";
import { useContext } from "react";
import { MessageCircle } from "lucide-react";
import { UserContext } from "../context/UserContext";
import HeaderLogo3D from "./HeaderLogo3D";
import Navbar from "./Navbar";
const Layout = ({ children }) => {
    const { user, logout, userId } = useContext(UserContext);

    const isAdmin = ["admin", "superuser"].includes(user?.role);
    const clinicId = 17;

    return (
        <div className="h-dvh flex flex-col overflow-hidden">
            {/* Header */}
            <Navbar/>

            {/* Main Content */}
            <main className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
                {children}
            </main>

            {/* Footer */}
            <footer className="sticky bottom-0 z-10 mt-auto bg-gray-800 text-white p-3 sm:p-4 text-center text-sm sm:text-base shrink-0">
                &copy; {new Date().getFullYear()} Ayat Management System. All rights
                reserved.
            </footer>
        </div>
    );
};

export default Layout;
