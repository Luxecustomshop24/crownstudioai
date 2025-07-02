"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
/**
 * Imports the Link component from the 'next/link' package.
 * Typically used for client-side navigation between routes in Next.js applications.
 * @type {import('next/link').default}
 */
var link_1 = require("next/link");
var image_1 = require("next/image");
var packages = [
    {
        name: "Free",
        image: "/pricing-free.png",
        imageAlt: "Free",
        imageSize: 120,
        titleClass: "text-yellow-700",
        desc: "20 credits • Basic features • Community support",
        price: "$0",
        priceClass: "text-yellow-700",
        bgClass: "bg-gradient-to-br from-[#fffbe6] to-[#f5e9b8]",
        borderClass: "border-yellow-200",
        button: (react_1["default"].createElement(button_1.Button, { asChild: true, className: "w-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-yellow-900 font-bold py-3 mt-auto shadow-md" },
            react_1["default"].createElement(link_1["default"], { href: "/auth/signup" }, "Get Started"))),
        shadowClass: "shadow-lg"
    },
    {
        name: "Pro",
        image: "/pricing-pro.png",
        imageAlt: "Pro",
        imageSize: 140,
        titleClass: "text-indigo-800",
        desc: "Unlimited credits • All features • Priority support",
        price: "$19/mo",
        priceClass: "text-indigo-800",
        bgClass: "bg-gradient-to-br from-[#e0e7ff] to-[#a5b4fc]",
        borderClass: "border-indigo-300",
        button: (react_1["default"].createElement(button_1.Button, { type: "submit", className: "w-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold py-3 mt-auto shadow-md" }, "Subscribe")),
        form: true,
        shadowClass: "shadow-xl"
    },
    {
        name: "Elite",
        image: "/pricing-elite.png",
        imageAlt: "Elite",
        imageSize: 180,
        titleClass: "text-yellow-800",
        desc: "Elite badge • 1,000,000 credits/year • All features • VIP support • Early access",
        price: "$100/year",
        priceClass: "text-yellow-800",
        bgClass: "bg-gradient-to-br from-[#fff1e6] to-[#ffd700]",
        borderClass: "border-yellow-400",
        button: (react_1["default"].createElement(button_1.Button, { type: "submit", className: "w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 font-bold py-3 mt-auto shadow-lg" }, "Become Elite")),
        form: true,
        formHiddenInput: react_1["default"].createElement("input", { type: "hidden", name: "package", value: "elite" }),
        shadowClass: "shadow-2xl"
    },
];
/**
 * Renders the pricing page for Crown Studio AI, displaying available packages and their features.
 * Each package is presented with its name, image, description, price, and a call-to-action button.
 * Some packages include a form for subscription or purchase.
 *
 * @returns {JSX.Element} The pricing page component.
 */
var PricingPage = function () {
    return (react_1["default"].createElement("div", { className: "min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1333] via-[#2d2250] to-[#1a1333] p-4" },
        react_1["default"].createElement("div", { className: "w-full max-w-5xl bg-black/50 backdrop-blur-2xl border border-yellow-500/40 rounded-3xl p-10 shadow-2xl" },
            react_1["default"].createElement("h1", { className: "text-5xl font-extrabold text-yellow-300 mb-2 text-center tracking-tight drop-shadow-lg" }, "Crown Studio AI Packages"),
            react_1["default"].createElement("p", { className: "text-gray-200 text-xl mb-12 text-center" }, "Choose your kingdom. Each tier unlocks more power, style, and creative freedom."),
            react_1["default"].createElement("div", { className: "flex flex-col md:flex-row gap-10 justify-center items-stretch" }, packages.map(function (pkg) { return (react_1["default"].createElement("div", { key: pkg.name, className: "flex-1 " + pkg.bgClass + " border-2 " + pkg.borderClass + " rounded-2xl p-8 flex flex-col items-center " + pkg.shadowClass },
                react_1["default"].createElement(image_1["default"], { src: pkg.image, alt: pkg.imageAlt, width: pkg.imageSize, height: pkg.imageSize, className: "mb-4 rounded-xl" }),
                react_1["default"].createElement("p", { className: "mb-4 text-center text-base md:text-lg" + (pkg.titleClass.includes('indigo') ? ' pricing-indigo-desc' : '') }, pkg.desc),
                react_1["default"].createElement("p", { className: "mb-4 text-center text-base md:text-lg", style: { color: pkg.titleClass.includes('indigo') ? '#3730a3' : undefined } }, pkg.desc),
                react_1["default"].createElement("span", { className: "text-4xl font-extrabold mb-4 " + pkg.priceClass }, pkg.price),
                pkg.form ? (react_1["default"].createElement("form", { action: "/api/checkout", method: "POST", className: "w-full" },
                    pkg.formHiddenInput,
                    pkg.button)) : (pkg.button))); })))));
};
exports["default"] = PricingPage;
