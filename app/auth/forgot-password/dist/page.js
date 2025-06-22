"use client";
"use strict";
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
exports.__esModule = true;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var card_1 = require("@/components/ui/card");
var input_1 = require("@/components/ui/input");
var label_1 = require("@/components/ui/label");
var lucide_react_1 = require("lucide-react");
/**
 * Renders the Forgot Password page, allowing users to request a password reset link via email.
 *
 * This component displays a form where users can enter their email address to receive a password reset link.
 * It handles form submission, displays loading and error states, and shows a confirmation message when the reset link is sent.
 *
 * @component
 * @returns {JSX.Element} The Forgot Password page UI.
 *
 * @example
 * ```tsx
 * <ForgotPasswordPage />
 * ```
 */
function ForgotPasswordPage() {
    var _this = this;
    var _a = react_1.useState(""), email = _a[0], setEmail = _a[1];
    var _b = react_1.useState(false), sent = _b[0], setSent = _b[1];
    var _c = react_1.useState(""), error = _c[0], setError = _c[1];
    var _d = react_1.useState(false), loading = _d[0], setLoading = _d[1];
    var handleSubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var res, data, _a, err_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    e.preventDefault();
                    setError("");
                    setLoading(true);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 7, 8, 9]);
                    return [4 /*yield*/, fetch("/api/auth/forgot-password", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ email: email })
                        })];
                case 2:
                    res = _b.sent();
                    data = {};
                    _b.label = 3;
                case 3:
                    _b.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, res.json()];
                case 4:
                    data = _b.sent();
                    return [3 /*break*/, 6];
                case 5:
                    _a = _b.sent();
                    return [3 /*break*/, 6];
                case 6:
                    if (!res.ok) {
                        setError(data.error || "Failed to send reset link.");
                        return [2 /*return*/];
                    }
                    if (data.success)
                        setSent(true);
                    else
                        setError(data.error || "Failed to send reset link.");
                    return [3 /*break*/, 9];
                case 7:
                    err_1 = _b.sent();
                    setError("Something went wrong. Please try again.");
                    return [3 /*break*/, 9];
                case 8:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 9: return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement("div", { className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 p-4" },
        React.createElement(card_1.Card, { className: "w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-500/30 relative" },
            React.createElement(card_1.CardHeader, { className: "text-center" },
                React.createElement(card_1.CardTitle, { className: "text-2xl font-bold text-white" }, "Forgot Password?")),
            React.createElement(card_1.CardContent, null, sent ? (React.createElement("div", { className: "text-green-400 text-center" }, "Check your email for a reset link.")) : (React.createElement("form", { onSubmit: handleSubmit, className: "space-y-4" },
                React.createElement("div", { className: "space-y-2" },
                    React.createElement(label_1.Label, { htmlFor: "email", className: "text-white font-medium" }, "Email Address"),
                    React.createElement("div", { className: "relative" },
                        React.createElement(lucide_react_1.Mail, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" }),
                        React.createElement(input_1.Input, { id: "email", type: "email", placeholder: "your@email.com", value: email, onChange: function (e) { return setEmail(e.target.value); }, className: "pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true }))),
                error && React.createElement("div", { className: "text-red-400 text-sm" }, error),
                React.createElement(button_1.Button, { type: "submit", disabled: loading, className: "w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold py-3" }, loading ? "Sending..." : "Send Reset Link")))))));
}
exports["default"] = ForgotPasswordPage;
