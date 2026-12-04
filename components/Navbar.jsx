import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import HeaderLogo3D from "./HeaderLogo3D.jsx";
import { UserContext } from "../context/UserContext.jsx";
import { navLinks } from "../constants/index.js";

const NavItems = ({ onClick = () => {} }) => {
    const { logout, token } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        onClick();
        navigate("/login");
    };

    return (
        <ul className="nav-ul">
            {navLinks.map((item) => (
                <li key={item.id} className="nav-li">
                    <a href={item.href} className="nav-li_a" onClick={onClick}>
                        {item.name}
                    </a>
                </li>
            ))}
            {token && (
                <li className="nav-li">
                    <button
                        onClick={handleLogout}
                        type="button"
                        className="nav-li_a w-full text-left text-red-300 hover:text-red-100 lg:text-right"
                    >
                        Logout
                    </button>
                </li>
            )}
        </ul>
    );
};

const Navbar = () => {
    const { user } = useContext(UserContext);
    const isAdmin = ["admin", "superuser"].includes(user?.role);
    const clinicId = 17;
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="sticky top-0 z-30 shrink-0 bg-emerald-800 text-white">
            <div className="relative mx-auto max-w-7xl px-3 sm:px-5">
                <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
                    <div className="flex min-w-0 items-center gap-2 sm:gap-4">
                        <Link to="/" className="flex shrink-0 items-center gap-2 transition hover:opacity-90">
                            <HeaderLogo3D />
                            <span className="font-semibold hover:underline">Hoome</span>
                        </Link>

                        {isAdmin ? (
                            <Link to="/patients" className="shrink-0 hover:underline">
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                to={`/chat/${clinicId}`}
                                aria-label="مراسلة الصفحة"
                                className="flex shrink-0 items-center gap-2"
                            >
                                <MessageCircle size={24} />
                                <span className="hidden font-bold sm:inline">
                                    مراسلة الصفحة
                                </span>
                            </Link>
                        )}
                    </div>

                    <h1 className="hidden shrink-0 px-3 text-center text-lg font-semibold xl:block 2xl:text-xl">
                        مشروع البصرة للطاقة المستدامة
                    </h1>

                    <button
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        className="inline-flex shrink-0 items-center justify-center rounded-md p-2 text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <nav className="hidden lg:block">
                        <NavItems />
                    </nav>
                </div>

                <div
                    id="mobile-navigation"
                    className={`nav-sidebar ${isOpen ? "max-h-[calc(100dvh-5rem)] opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
                >
                    <nav className="p-4 sm:p-5">
                        <NavItems onClick={closeMenu} />
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar