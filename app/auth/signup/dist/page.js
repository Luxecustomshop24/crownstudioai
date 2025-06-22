"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var card_1 = require("@/components/ui/card");
var input_1 = require("@/components/ui/input");
var label_1 = require("@/components/ui/label");
var crown_logo_1 = require("@/components/crown-logo");
var lucide_react_1 = require("lucide-react");
var link_1 = require("next/link");
var navigation_1 = require("next/navigation");
function SignUpPage() {
    var _this = this;
    var _a = react_1.useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    }), formData = _a[0], setFormData = _a[1];
    var _b = react_1.useState(false), isLoading = _b[0], setIsLoading = _b[1];
    var _c = react_1.useState(""), error = _c[0], setError = _c[1];
    var _d = react_1.useState(""), success = _d[0], setSuccess = _d[1];
    var router = navigation_1.useRouter();
    var handleSubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var response, data, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    e.preventDefault();
                    setError("");
                    setSuccess("");
                    if (formData.password !== formData.confirmPassword) {
                        setError("Passwords don't match");
                        return [2 /*return*/];
                    }
                    if (formData.password.length < 6) {
                        setError("Password must be at least 6 characters");
                        return [2 /*return*/];
                    }
                    setIsLoading(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, fetch("/api/auth/signup", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                name: formData.name,
                                email: formData.email,
                                password: formData.password
                            })
                        })];
                case 2:
                    response = _a.sent();
                    return [4 /*yield*/, response.json()];
                case 3:
                    data = _a.sent();
                    if (data.success) {
                        setSuccess(data.message);
                        setTimeout(function () {
                            router.push("/auth/signin?message=Account created successfully");
                        }, 2000);
                    }
                    else {
                        setError(data.error);
                    }
                    return [3 /*break*/, 6];
                case 4:
                    error_1 = _a.sent();
                    setError("Something went wrong. Please try again.");
                    return [3 /*break*/, 6];
                case 5:
                    setIsLoading(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    return (react_2["default"].createElement("div", { className: "min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 flex items-center justify-center p-4" },
        react_2["default"].createElement("div", { className: "absolute inset-0 overflow-hidden" },
            react_2["default"].createElement("div", { className: "absolute -inset-10 opacity-20" },
                react_2["default"].createElement("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" }),
                react_2["default"].createElement("div", { className: "absolute top-3/4 right-1/4 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" }))),
        react_2["default"].createElement(card_1.Card, { className: "w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-500/30 relative" },
            react_2["default"].createElement(card_1.CardHeader, { className: "text-center" },
                react_2["default"].createElement("div", { className: "flex justify-center mb-6" },
                    react_2["default"].createElement(crown_logo_1.CrownLogo, { size: "xl", variant: "premium", showText: false })),
                react_2["default"].createElement(card_1.CardTitle, { className: "text-3xl font-bold text-white" }, "Join Crown Studio AI"),
                react_2["default"].createElement(card_1.CardDescription, { className: "text-gray-300 text-lg" }, "Unlock the power of AI design intelligence"),
                react_2["default"].createElement("div", { className: "flex items-center justify-center space-x-2 mt-6 p-4 bg-gradient-to-r from-yellow-900/30 to-amber-900/30 border border-yellow-500/30 rounded-lg" },
                    react_2["default"].createElement(lucide_react_1.Brain, { className: "w-8 h-8 text-yellow-400" }),
                    react_2["default"].createElement("div", { className: "text-center" },
                        react_2["default"].createElement("div", { className: "text-yellow-300 font-bold text-xl" }, "20 AI Credits FREE"),
                        react_2["default"].createElement("div", { className: "text-yellow-400/80 text-sm" }, "Start creating instantly")),
                    react_2["default"].createElement("div", { className: "flex" }, __spreadArrays(Array(5)).map(function (_, i) { return (react_2["default"].createElement(lucide_react_1.Star, { key: i, className: "w-4 h-4 text-yellow-400 fill-current" })); })))),
            react_2["default"].createElement(card_1.CardContent, null,
                react_2["default"].createElement("form", { onSubmit: handleSubmit, className: "space-y-4" },
                    react_2["default"].createElement("div", { className: "space-y-2" },
                        react_2["default"].createElement(label_1.Label, { htmlFor: "name", className: "text-white font-medium" }, "Full Name"),
                        react_2["default"].createElement("div", { className: "relative" },
                            react_2["default"].createElement(lucide_react_1.User, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" }),
                            react_2["default"].createElement(input_1.Input, { id: "name", type: "text", placeholder: "Enter your name", value: formData.name, onChange: function (e) { return setFormData(__assign(__assign({}, formData), { name: e.target.value })); }, className: "pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true }))),
                    react_2["default"].createElement("div", { className: "space-y-2" },
                        react_2["default"].createElement(label_1.Label, { htmlFor: "email", className: "text-white font-medium" }, "Email Address"),
                        react_2["default"].createElement("div", { className: "relative" },
                            react_2["default"].createElement(lucide_react_1.Mail, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" }),
                            react_2["default"].createElement(input_1.Input, { id: "email", type: "email", placeholder: "your@email.com", value: formData.email, onChange: function (e) { return setFormData(__assign(__assign({}, formData), { email: e.target.value })); }, className: "pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true }))),
                    react_2["default"].createElement("div", { className: "space-y-2" },
                        react_2["default"].createElement(label_1.Label, { htmlFor: "password", className: "text-white font-medium" }, "Password"),
                        react_2["default"].createElement("div", { className: "relative" },
                            react_2["default"].createElement(lucide_react_1.Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" }),
                            react_2["default"].createElement(input_1.Input, { id: "password", type: "password", placeholder: "Create a secure password", value: formData.password, onChange: function (e) { return setFormData(__assign(__assign({}, formData), { password: e.target.value })); }, className: "pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true }))),
                    react_2["default"].createElement("div", { className: "space-y-2" },
                        react_2["default"].createElement(label_1.Label, { htmlFor: "confirmPassword", className: "text-white font-medium" }, "Confirm Password"),
                        react_2["default"].createElement("div", { className: "relative" },
                            react_2["default"].createElement(lucide_react_1.Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" }),
                            react_2["default"].createElement(input_1.Input, { id: "confirmPassword", type: "password", placeholder: "Confirm your password", value: formData.confirmPassword, onChange: function (e) { return setFormData(__assign(__assign({}, formData), { confirmPassword: e.target.value })); }, className: "pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true }))),
                    error && (react_2["default"].createElement("div", { className: "p-3 bg-red-900/30 border border-red-500/30 rounded-lg" },
                        react_2["default"].createElement("p", { className: "text-red-300 text-sm" }, error))),
                    success && (react_2["default"].createElement("div", { className: "p-3 bg-green-900/30 border border-green-500/30 rounded-lg" },
                        react_2["default"].createElement("p", { className: "text-green-300 text-sm" }, success))),
                    react_2["default"].createElement(button_1.Button, { type: "submit", disabled: isLoading, className: "w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold py-3 shadow-lg shadow-yellow-500/25 transform hover:scale-105 transition-all duration-300" }, isLoading ? (react_2["default"].createElement(react_2["default"].Fragment, null,
                        react_2["default"].createElement(lucide_react_1.Loader2, { className: "w-5 h-5 mr-2 animate-spin" }),
                        "Creating Your AI Studio...")) : (react_2["default"].createElement(react_2["default"].Fragment, null,
                        react_2["default"].createElement(lucide_react_1.Crown, { className: "w-5 h-5 mr-2" }),
                        "Claim Your Crown",
                        react_2["default"].createElement(lucide_react_1.Sparkles, { className: "w-5 h-5 ml-2" })))),
                    react_2["default"].createElement("div", { className: "text-center text-xs text-gray-400 pt-2" }, "By signing up, you agree to our Terms of Service and Privacy Policy")),
                react_2["default"].createElement("div", { className: "mt-6 text-center" },
                    react_2["default"].createElement("p", { className: "text-gray-400" },
                        "Already have a crown?",
                        " ",
                        react_2["default"].createElement(link_1["default"], { href: "/auth/signin", className: "text-yellow-400 hover:text-yellow-300 font-medium" }, "Sign in here")))))));
}
exports["default"] = SignUpPage;
