
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/Smart School Connect Logo.png";

function DashboardLayout({ title, children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    const navigationItems = [
        {
            label: "Dashboard",
            path: "/dashboard",
            icon: "▦",
        },

        ...(user?.role === "teacher"
            ? [
                {
                    label: "Create Homework",
                    path: "/teacher/create-homework",
                    icon: "📚",
                },
                {
                    label: "Send Message",
                    path: "/teacher/send-message",
                    icon: "💬",
                },
                {
                    label: "Sent Messages",
                    path: "/teacher/sent-messages",
                    icon: "📨",
                },
            ]
            : []),
    ];

    const isActive = (path) => {
        if (path === "/dashboard") {
            return location.pathname === path;
        }

        return location.pathname.startsWith(path);
    };

    return (
        <div className="flex h-screen overflow-hidden bg-slate-100">

            {/* Desktop Sidebar */}
            <aside className="hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-slate-900 p-6 text-white md:flex">

                <h1 className="text-2xl font-bold text-indigo-400">
                    Smart School
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Connect
                </p>

                {/* Desktop Navigation */}
                <div className="mt-10">
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                        Main Menu
                    </p>

                    <nav className="mt-4 space-y-2">
                        <Link
                            to="/"
                            className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                            <span className="text-xl">⌂</span>
                            Home
                        </Link>

                        {navigationItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition ${isActive(item.path)
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                    }`}
                            >
                                <span>{item.icon}</span>
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* User Details and Logout */}
                <div className="mt-auto border-t border-slate-700 pt-5">
                    <p className="font-semibold">
                        {user?.name}
                    </p>

                    <p className="mt-1 text-sm capitalize text-slate-400">
                        {user?.role}
                    </p>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-6 w-full rounded-lg bg-red-500 px-4 py-3 font-semibold transition hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Dashboard */}
            <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">

                    {/* Logo */}
                    <div className="flex min-w-0 items-center gap-4">
                        <img
                            src={logo}
                            alt="Smart School Connect"
                            className="h-14 w-auto max-w-47.5 object-contain sm:max-w-60"
                        />

                        <div className="hidden border-l border-slate-200 pl-4 sm:block">
                            <h2 className="text-lg font-bold text-slate-800">
                                {title || "Dashboard"}
                            </h2>

                            <p className="text-sm text-slate-500">
                                Welcome, {user?.name}
                            </p>
                        </div>
                    </div>

                    {/* Mobile Page Title */}
                    <div className="w-full sm:hidden">
                        <h2 className="text-lg font-bold text-slate-800">
                            {title || "Dashboard"}
                        </h2>

                        <p className="text-sm text-slate-500">
                            Welcome, {user?.name}
                        </p>
                    </div>

                    {/* Mobile Logout */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 md:hidden"
                    >
                        Logout
                    </button>

                    {/* Current Role */}
                    <div className="hidden rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold capitalize text-indigo-700 sm:block">
                        {user?.role}
                    </div>
                </header>

                {/* Page Content */}
                <section className="flex-1 p-4 pb-24 sm:p-8 md:pb-8">
                    {children}
                </section>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-slate-200 bg-white px-2 py-3 shadow-lg md:hidden">

                <Link
                    to="/"
                    className="flex flex-col items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-indigo-600"
                >
                    <span className="text-2xl">⌂</span>
                    <span>Home</span>
                </Link>

                <Link
                    to="/dashboard"
                    className={`flex flex-col items-center gap-1 text-sm font-medium ${isActive("/dashboard")
                            ? "text-indigo-600"
                            : "text-slate-600 hover:text-indigo-600"
                        }`}
                >
                    <span className="text-2xl">▦</span>
                    <span>Dashboard</span>
                </Link>

                {/* Teacher-only Mobile Navigation */}
                {user?.role === "teacher" && (
                    <>
                        <Link
                            to="/teacher/create-homework"
                            className={`flex flex-col items-center gap-1 text-sm font-medium ${isActive("/teacher/create-homework")
                                    ? "text-indigo-600"
                                    : "text-slate-600 hover:text-indigo-600"
                                }`}
                        >
                            <span className="text-xl">📚</span>
                            <span>Homework</span>
                        </Link>

                        <Link
                            to="/teacher/send-message"
                            className={`flex flex-col items-center gap-1 text-sm font-medium ${isActive("/teacher/send-message")
                                    ? "text-indigo-600"
                                    : "text-slate-600 hover:text-indigo-600"
                                }`}
                        >
                            <span className="text-xl">💬</span>
                            <span>Messages</span>
                        </Link>
                    </>
                )}
            </nav>
        </div>
    );
}

export default DashboardLayout;
