
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    // Clear the user's session and return to the home page.
    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    const features = [
        {
            icon: "📚",
            title: "Homework Management",
            description:
                "Teachers can assign homework, set due dates, and monitor student submissions.",
        },
        {
            icon: "💬",
            title: "Parent-Teacher Communication",
            description:
                "Connect parents and teachers through simple and direct communication.",
        },
        {
            icon: "🤖",
            title: "AI Assistance",
            description:
                "Use AI to help draft messages and summarize important school updates.",
        },
        {
            icon: "📊",
            title: "Student Progress",
            description:
                "Parents and students can keep track of homework and academic progress.",
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Create an Account",
            description: "Register as a student or parent to get started.",
        },
        {
            number: "02",
            title: "Connect with School",
            description: "Teachers and administrators manage student connections.",
        },
        {
            number: "03",
            title: "Stay Updated",
            description:
                "View homework, messages, and important updates in one place.",
        },
    ];

    return (
        <div className="min-h-screen overflow-x-clip bg-white text-slate-800">

            {/* NAVBAR */}
            <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-lg">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                    {/* Smart School Connect Logo */}
                    <Link
                        to="/"
                        className="flex shrink-0 items-center"
                    >
                        <img
                            src="./src/assets/Smart School Connect Logo.png"
                            alt="Smart School Connect"
                            className="h-14 w-auto max-w-47.5 object-contain sm:h-16 sm:max-w-62.5"
                        />
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden items-center gap-8 md:flex">
                        <a
                            href="#home"
                            className="text-sm font-semibold text-indigo-600"
                        >
                            Home
                        </a>

                        <a
                            href="#about"
                            className="text-sm font-medium text-slate-600 hover:text-indigo-600"
                        >
                            About
                        </a>

                        <a
                            href="#features"
                            className="text-sm font-medium text-slate-600 hover:text-indigo-600"
                        >
                            Features
                        </a>

                        <a
                            href="#how-it-works"
                            className="text-sm font-medium text-slate-600 hover:text-indigo-600"
                        >
                            How It Works
                        </a>
                    </div>

                    {/* Authentication Navigation */}
                    <div className="flex items-center gap-2 sm:gap-3">

                        {isAuthenticated ? (
                            <>
                                {/* Logged-in User Details */}
                                <div className="hidden text-right sm:block">
                                    <p className="text-sm font-bold text-slate-800">
                                        Welcome, {user?.name}
                                    </p>

                                    <p className="text-xs capitalize text-indigo-600">
                                        {user?.role}
                                    </p>
                                </div>

                                {/* User Avatar */}
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>

                                {/* Dashboard Button */}
                                <Link
                                    to="/dashboard"
                                    className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:px-5"
                                >
                                    Dashboard
                                </Link>

                                {/* Logout Button */}
                                <button
                                    onClick={handleLogout}
                                    className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:px-5"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                {/* Login */}
                                <Link
                                    to="/login"
                                    className="rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 sm:px-5"
                                >
                                    Login
                                </Link>

                                {/* Signup */}
                                <Link
                                    to="/signup"
                                    className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 sm:px-5"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}

                    </div>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section
                id="home"
                className="relative isolate overflow-hidden bg-linear-to-br from-indigo-50 via-white to-purple-50"
            >

                {/* Decorative Shapes */}
                <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl"></div>

                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            A smarter way to connect with school
                        </span>

                        <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                            Bringing Schools,
                            <span className="block text-indigo-600">
                                Parents & Students
                            </span>
                            Together.
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                            Smart School Connect makes school communication
                            easier. Manage homework, stay connected with
                            teachers, and follow student progress—all in one place.
                        </p>

                        {/* Hero Action Buttons */}
                        <div className="mt-9 flex flex-wrap gap-4">

                            {isAuthenticated ? (
                                <Link
                                    to="/dashboard"
                                    className="rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
                                >
                                    Go to Dashboard →
                                </Link>
                            ) : (
                                <Link
                                    to="/signup"
                                    className="rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
                                >
                                    Get Started →
                                </Link>
                            )}

                            <a
                                href="#about"
                                className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                            >
                                Explore More
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-slate-500">
                            <span>✓ Easy Communication</span>
                            <span>✓ Smart Learning</span>
                            <span>✓ Better Connection</span>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative mx-auto w-full max-w-lg">
                        <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-purple-200/70 blur-2xl"></div>
                        <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-indigo-200/70 blur-2xl"></div>

                        <div className="relative rounded-3xl border border-white bg-white/80 p-5 shadow-2xl shadow-indigo-100 backdrop-blur-sm sm:p-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        Welcome to
                                    </p>
                                    <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                                        Smart School Connect
                                    </h2>
                                </div>

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
                                    🎓
                                </div>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-indigo-50 p-5">
                                    <span className="text-3xl">📚</span>
                                    <h3 className="mt-3 font-bold text-slate-800">
                                        Homework
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Assignments and due dates
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-purple-50 p-5">
                                    <span className="text-3xl">💬</span>
                                    <h3 className="mt-3 font-bold text-slate-800">
                                        Messages
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Stay connected
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-blue-50 p-5">
                                    <span className="text-3xl">🤖</span>
                                    <h3 className="mt-3 font-bold text-slate-800">
                                        AI Support
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Smarter assistance
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-emerald-50 p-5">
                                    <span className="text-3xl">📈</span>
                                    <h3 className="mt-3 font-bold text-slate-800">
                                        Progress
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Track learning
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-2xl bg-indigo-600 p-5 text-white">
                                <p className="text-sm text-indigo-100">
                                    Our goal
                                </p>
                                <p className="mt-1 text-lg font-bold">
                                    Better communication. Better education.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION */}
            <section id="about" className="px-5 py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-purple-100"></div>

                        <div className="relative rounded-3xl bg-linear-to-br from-indigo-600 to-purple-600 p-8 text-white shadow-xl sm:p-12">
                            <div className="text-6xl">🏫</div>

                            <h2 className="mt-7 text-3xl font-extrabold">
                                One Platform.
                                <br />
                                Three Connections.
                            </h2>

                            <p className="mt-4 leading-7 text-indigo-100">
                                A shared digital space for students, parents,
                                and teachers to communicate and stay informed.
                            </p>

                            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                                {["Students", "Teachers", "Parents"].map((role) => (
                                    <div
                                        key={role}
                                        className="rounded-xl bg-white/15 p-3"
                                    >
                                        <p className="text-sm font-bold">
                                            {role}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="font-bold uppercase tracking-widest text-indigo-600">
                            About Us
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                            Making School Communication
                            <span className="text-indigo-600">
                                {" "}Simple & Smart.
                            </span>
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Smart School Connect is an educational communication
                            platform designed to bring students, parents, and
                            teachers closer together.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Our platform helps teachers manage homework and
                            communicate with parents. Students can view their
                            assignments, while parents can stay informed about
                            their children's academic activities.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            With AI-assisted features, we aim to make everyday
                            school communication more convenient and efficient.
                        </p>

                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="mt-8 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                            >
                                Visit Dashboard →
                            </Link>
                        ) : (
                            <Link
                                to="/signup"
                                className="mt-8 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                            >
                                Join Our Platform →
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section id="features" className="bg-slate-50 px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <p className="font-bold uppercase tracking-widest text-indigo-600">
                            Our Features
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            Everything Your School Needs
                        </h2>

                        <p className="mt-4 leading-7 text-slate-500">
                            Useful tools that make learning and communication
                            easier for the entire school community.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-100"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-3xl transition group-hover:bg-indigo-100">
                                    {feature.icon}
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-slate-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section id="how-it-works" className="px-5 py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="text-center">
                        <p className="font-bold uppercase tracking-widest text-indigo-600">
                            Simple Process
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            How Smart School Connect Works
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="relative rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"
                            >
                                <span className="text-5xl font-extrabold text-indigo-100">
                                    {step.number}
                                </span>

                                <h3 className="mt-5 text-xl font-bold text-slate-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 leading-7 text-slate-500">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="px-5 pb-20 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-r from-indigo-700 to-purple-700 px-6 py-16 text-center text-white sm:px-12">

                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border-35 border-white/10"></div>
                    <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-35 border-white/10"></div>

                    <div className="relative">
                        <h2 className="text-3xl font-extrabold sm:text-4xl">
                            Be Part of a Smarter School Community
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
                            Connect with teachers, stay updated on homework,
                            and make school communication easier.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-4">

                            {isAuthenticated ? (
                                <Link
                                    to="/dashboard"
                                    className="rounded-xl bg-white px-7 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/signup"
                                        className="rounded-xl bg-white px-7 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50"
                                    >
                                        Create Account
                                    </Link>

                                    <Link
                                        to="/login"
                                        className="rounded-xl border border-white/50 px-7 py-3 font-bold text-white transition hover:bg-white/10"
                                    >
                                        Login
                                    </Link>
                                </>
                            )}

                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-slate-100 bg-slate-950 px-5 py-10 text-white lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

                    <div>
                        <h2 className="text-xl font-extrabold">
                            Smart School Connect
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            Connecting schools, parents, and students.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
                        <a href="#home" className="hover:text-white">
                            Home
                        </a>

                        <a href="#about" className="hover:text-white">
                            About
                        </a>

                        <a href="#features" className="hover:text-white">
                            Features
                        </a>

                        {isAuthenticated ? (
                            <Link to="/dashboard" className="hover:text-white">
                                Dashboard
                            </Link>
                        ) : (
                            <Link to="/login" className="hover:text-white">
                                Login
                            </Link>
                        )}
                    </div>
                </div>

                <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
                    © {new Date().getFullYear()} Smart School Connect. All rights reserved.
                </div>
            </footer>

        </div>
    );
}

export default Home;
