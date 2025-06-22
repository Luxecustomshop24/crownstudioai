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
var navigation_1 = require("next/navigation");
var button_1 = require("@/components/ui/button");
var card_1 = require("@/components/ui/card");
var input_1 = require("@/components/ui/input");
var label_1 = require("@/components/ui/label");
var ResetPasswordPage = function () {
    var router = navigation_1.useRouter();
    var searchParams = navigation_1.useSearchParams();
    var _a = react_1.useState(""), password = _a[0], setPassword = _a[1];
    var _b = react_1.useState(""), confirm = _b[0], setConfirm = _b[1];
    var _c = react_1.useState(""), error = _c[0], setError = _c[1];
    var _d = react_1.useState(false), success = _d[0], setSuccess = _d[1];
    var _e = react_1.useState(false), loading = _e[0], setLoading = _e[1];
    var token = searchParams.get("token");
    var email = searchParams.get("email");
    var handleSubmit = function (e) { return __awaiter(void 0, void 0, void 0, function () {
        var res, data, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    e.preventDefault();
                    setError("");
                    if (password.length < 6)
                        return [2 /*return*/, setError("Password must be at least 6 characters.")];
                    if (password !== confirm)
                        return [2 /*return*/, setError("Passwords do not match.")];
                    setLoading(true);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, fetch("/api/auth/reset-password", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ email: email, token: token, password: password })
                        })];
                case 2:
                    res = _b.sent();
                    return [4 /*yield*/, res.json()];
                case 3:
                    data = _b.sent();
                    if (data.success)
                        setSuccess(true);
                    else
                        setError(data.error || "Failed to reset password.");
                    return [3 /*break*/, 6];
                case 4:
                    _a = _b.sent();
                    setError("Something went wrong. Please try again.");
                    return [3 /*break*/, 6];
                case 5:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    return (react_1["default"].createElement("div", { className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 p-4" },
        react_1["default"].createElement(card_1.Card, { className: "w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-500/30 relative" },
            react_1["default"].createElement(card_1.CardHeader, { className: "text-center" },
                react_1["default"].createElement(card_1.CardTitle, { className: "text-2xl font-bold text-white" }, "Reset Password")),
            react_1["default"].createElement(card_1.CardContent, null, success ? (react_1["default"].createElement("div", { className: "text-green-400 text-center" }, "Password reset! You can now sign in.")) : (react_1["default"].createElement("form", { onSubmit: handleSubmit, className: "space-y-4" },
                react_1["default"].createElement("div", { className: "space-y-2" },
                    react_1["default"].createElement(label_1.Label, { htmlFor: "password", className: "text-white font-medium" }, "New Password"),
                    react_1["default"].createElement(input_1.Input, { id: "password", type: "password", value: password, onChange: function (e) { return setPassword(e.target.value); }, className: "bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true })),
                react_1["default"].createElement("div", { className: "space-y-2" },
                    react_1["default"].createElement(label_1.Label, { htmlFor: "confirm", className: "text-white font-medium" }, "Confirm Password"),
                    react_1["default"].createElement(input_1.Input, { id: "confirm", type: "password", value: confirm, onChange: function (e) { return setConfirm(e.target.value); }, className: "bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500", required: true })),
                error && react_1["default"].createElement("div", { className: "text-red-400 text-sm" }, error),
                react_1["default"].createElement(button_1.Button, { type: "submit", disabled: loading, className: "w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold py-3" }, loading ? "Resetting..." : "Reset Password")))))));
};
exports["default"] = ResetPasswordPage;
