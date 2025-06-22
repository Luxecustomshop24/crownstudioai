"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.metadata = void 0;
require("./globals.css");
var navigation_menu_1 = require("@/components/ui/navigation-menu");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var framer_motion_1 = require("framer-motion");
var profile_dropdown_1 = require("@/components/ui/profile-dropdown");
var react_1 = require("react");
exports.metadata = {
    title: 'Crown Studio AI',
    description: 'Create, design, and rule your AI kingdom in style.',
    generator: 'v0.dev'
};
function GoldenSparkles() {
    return (React.createElement("svg", { width: "100vw", height: "100vh", className: "absolute inset-0 w-full h-full", style: { pointerEvents: 'none' } }, __spreadArrays(Array(30)).map(function (_, i) { return (React.createElement("circle", { key: i, cx: Math.random() * window.innerWidth, cy: Math.random() * window.innerHeight, r: Math.random() * 2 + 1, fill: "#ffe066", opacity: Math.random() * 0.5 + 0.2 })); })));
}
function FloatingCrowns() {
    return (React.createElement("div", { className: "absolute inset-0 w-full h-full pointer-events-none" }, __spreadArrays(Array(5)).map(function (_, i) { return (React.createElement(lucide_react_1.Crown, { key: i, className: "absolute animate-float", style: {
            left: Math.random() * 90 + "%",
            top: Math.random() * 90 + "%",
            opacity: 0.15 + Math.random() * 0.15,
            width: 32 + Math.random() * 32,
            height: 32 + Math.random() * 32,
            color: '#ffe066',
            filter: 'blur(0.5px)',
            animationDuration: 6 + Math.random() * 6 + "s"
        } })); })));
}
function RootLayout(_a) {
    var children = _a.children;
    var pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    var _b = react_1.useState(null), user = _b[0], setUser = _b[1];
    react_1.useEffect(function () {
        // Fetch user info (mock/demo)
        setUser({ name: 'Royal User', plan: 'elite', avatar: '/placeholder-user.jpg' });
    }, []);
    return (React.createElement("html", { lang: "en" },
        React.createElement("body", { className: "bg-gradient-to-br from-[#1a1333] via-[#2d2250] to-[#1a1333] min-h-screen font-serif overflow-x-hidden" },
            React.createElement("div", { className: "pointer-events-none fixed inset-0 z-0" },
                React.createElement(GoldenSparkles, null),
                React.createElement(FloatingCrowns, null)),
            React.createElement("nav", { className: "fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-2xl border-b border-yellow-400/30 shadow-2xl animate-fade-in-down" },
                React.createElement("div", { className: "max-w-7xl mx-auto px-6 py-3 flex items-center justify-between" },
                    React.createElement(link_1["default"], { href: "/", className: "flex items-center gap-2 group" },
                        React.createElement("span", { className: "relative flex items-center" },
                            React.createElement(lucide_react_1.Crown, { className: "w-8 h-8 text-yellow-400 drop-shadow-glow animate-crown-glow" }),
                            React.createElement("span", { className: "absolute -top-2 -right-2 w-4 h-4 bg-yellow-300 rounded-full blur-lg opacity-70 animate-pulse" })),
                        React.createElement("span", { className: "text-3xl font-extrabold text-yellow-200 tracking-tight drop-shadow-lg group-hover:text-yellow-400 transition-colors duration-300" }, "Crown Studio AI")),
                    React.createElement("div", { className: "flex items-center gap-4" },
                        React.createElement(navigation_menu_1.NavigationMenu, null,
                            React.createElement(navigation_menu_1.NavigationMenuList, null,
                                React.createElement(navigation_menu_1.NavigationMenuItem, null,
                                    React.createElement(link_1["default"], { href: "/editor", className: "px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10" }, "Editor")),
                                React.createElement(navigation_menu_1.NavigationMenuItem, null,
                                    React.createElement(link_1["default"], { href: "/pricing", className: "px-5 py-2 text-yellow-300 hover:text-yellow-100 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/20" }, "Pricing")),
                                React.createElement(navigation_menu_1.NavigationMenuItem, null,
                                    React.createElement(link_1["default"], { href: "/auth/signin", className: "px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10" }, "Sign In")),
                                React.createElement(navigation_menu_1.NavigationMenuItem, null,
                                    React.createElement(link_1["default"], { href: "/auth/signup", className: "px-5 py-2 text-white hover:text-yellow-300 font-semibold text-lg rounded-xl transition-all duration-300 hover:bg-yellow-400/10" }, "Sign Up")))),
                        React.createElement(profile_dropdown_1.ProfileDropdown, { user: user })))),
            React.createElement(framer_motion_1.AnimatePresence, { mode: "wait" },
                React.createElement(framer_motion_1.motion.main, { key: pathname, initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -32 }, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }, className: "pt-28 pb-10 px-2 md:px-0 max-w-7xl mx-auto w-full min-h-[calc(100vh-7rem)] transition-all duration-500 animate-fade-in-up" },
                    React.createElement("div", { className: "rounded-3xl bg-gradient-to-br from-yellow-100/5 via-yellow-200/5 to-yellow-100/0 shadow-xl p-4 md:p-10 min-h-[60vh] border border-yellow-400/10 animate-gradient-move" }, children))),
            React.createElement("style", { jsx: true, global: true }, "\n          @keyframes crown-glow {\n            0%, 100% { filter: drop-shadow(0 0 12px #ffe066); }\n            50% { filter: drop-shadow(0 0 32px #ffd700); }\n          }\n          .animate-crown-glow {\n            animation: crown-glow 2s infinite;\n          }\n          @keyframes fade-in-down {\n            from { opacity: 0; transform: translateY(-24px); }\n            to { opacity: 1; transform: translateY(0); }\n          }\n          .animate-fade-in-down {\n            animation: fade-in-down 1s cubic-bezier(0.4,0,0.2,1);\n          }\n          @keyframes fade-in-up {\n            from { opacity: 0; transform: translateY(24px); }\n            to { opacity: 1; transform: translateY(0); }\n          }\n          .animate-fade-in-up {\n            animation: fade-in-up 1s cubic-bezier(0.4,0,0.2,1);\n          }\n          @keyframes gradient-move {\n            0% { background-position: 0% 50%; }\n            50% { background-position: 100% 50%; }\n            100% { background-position: 0% 50%; }\n          }\n          .animate-gradient-move {\n            background-size: 200% 200%;\n            animation: gradient-move 8s ease-in-out infinite;\n          }\n          .drop-shadow-glow {\n            filter: drop-shadow(0 0 8px #ffe066);\n          }\n        "))));
}
exports["default"] = RootLayout;
