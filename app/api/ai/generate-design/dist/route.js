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
exports.POST = void 0;
var ai_1 = require("ai");
var xai_1 = require("@ai-sdk/xai");
var supabase_js_1 = require("@supabase/supabase-js");
var server_1 = require("next/server");
var jsonwebtoken_1 = require("jsonwebtoken");
function getSupabaseClient() {
    var supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    var supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseKey) {
        return null;
    }
    return supabase_js_1.createClient(supabaseUrl, supabaseKey);
}
function getUserFromToken(request) {
    var _a;
    return __awaiter(this, void 0, void 0, function () {
        var supabase, token, decoded, user, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    supabase = getSupabaseClient();
                    if (!supabase)
                        return [2 /*return*/, null];
                    token = (_a = request.cookies.get("auth-token")) === null || _a === void 0 ? void 0 : _a.value;
                    if (!token || !process.env.JWT_SECRET)
                        return [2 /*return*/, null];
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    decoded = jsonwebtoken_1["default"].verify(token, process.env.JWT_SECRET);
                    return [4 /*yield*/, supabase.from("users").select("*").eq("id", decoded.userId).single()];
                case 2:
                    user = (_c.sent()).data;
                    return [2 /*return*/, user];
                case 3:
                    _b = _c.sent();
                    return [2 /*return*/, null];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function POST(request) {
    return __awaiter(this, void 0, void 0, function () {
        var supabase, user, _a, prompt, _b, designType, systemPrompt, text, designSuggestions, error_1;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 6, , 7]);
                    // Check if required environment variables are available
                    if (!process.env.XAI_API_KEY) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "AI service not configured" }, { status: 503 })];
                    }
                    supabase = getSupabaseClient();
                    if (!supabase) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "Database not configured" }, { status: 503 })];
                    }
                    return [4 /*yield*/, getUserFromToken(request)];
                case 1:
                    user = _c.sent();
                    if (!user) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "Please sign in to use AI features" }, { status: 401 })];
                    }
                    // Check if user has tokens (for trial users) or valid subscription
                    if (user.plan === "trial" && user.tokens <= 0) {
                        return [2 /*return*/, server_1.NextResponse.json({
                                error: "No tokens remaining. Upgrade to Pro ($9.99/month) or Platinum ($100/year) for unlimited access.",
                                needsUpgrade: true
                            }, { status: 403 })];
                    }
                    return [4 /*yield*/, request.json()];
                case 2:
                    _a = _c.sent(), prompt = _a.prompt, _b = _a.designType, designType = _b === void 0 ? "general" : _b;
                    if (!prompt) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "Prompt is required" }, { status: 400 })];
                    }
                    systemPrompt = "You are an elite graphic designer and AI assistant with expertise in modern design trends, color theory, and brand strategy. Based on the user's prompt, generate detailed, professional design suggestions including:\n\n1. Layout recommendations (positioning, hierarchy, spacing, grid systems)\n2. Color palette (5-7 colors with hex codes, psychological impact, and specific usage)\n3. Typography suggestions (font pairings, sizes, weights, hierarchy)\n4. Content suggestions (compelling headlines, body text, call-to-actions)\n5. Visual elements (shapes, icons, images, textures to include)\n6. Style direction (modern, minimalist, bold, luxury, etc.)\n7. Brand positioning and emotional impact\n\nReturn your response as a JSON object with the following structure:\n{\n  \"layout\": {\n    \"style\": \"string\",\n    \"arrangement\": \"string\",\n    \"hierarchy\": [\"element1\", \"element2\", \"element3\"],\n    \"gridSystem\": \"string\",\n    \"spacing\": \"string\"\n  },\n  \"colorPalette\": [\n    {\"color\": \"#hexcode\", \"name\": \"colorname\", \"usage\": \"description\", \"psychology\": \"emotional impact\"},\n    ...\n  ],\n  \"typography\": {\n    \"primaryFont\": \"fontname\",\n    \"secondaryFont\": \"fontname\",\n    \"headlineSize\": number,\n    \"bodySize\": number,\n    \"fontWeight\": \"string\",\n    \"lineHeight\": \"string\"\n  },\n  \"content\": {\n    \"headline\": \"compelling headline\",\n    \"subheadline\": \"supporting subheadline\",\n    \"bodyText\": \"engaging body content\",\n    \"cta\": \"action-oriented CTA\",\n    \"tagline\": \"memorable tagline\"\n  },\n  \"visualElements\": [\n    {\"type\": \"shape|image|icon|texture\", \"description\": \"what to add\", \"position\": \"where to place\", \"purpose\": \"why include\"}\n  ],\n  \"styleDirection\": \"comprehensive style description\",\n  \"brandStrategy\": \"brand positioning and target audience insights\"\n}";
                    return [4 /*yield*/, ai_1.generateText({
                            model: xai_1.xai("grok-3"),
                            system: systemPrompt,
                            prompt: "Design brief: " + prompt + "\nDesign type: " + designType + "\n\nGenerate comprehensive, elite-level design recommendations that would impress professional designers and brand strategists.",
                            maxTokens: 3000
                        })
                        // Consume token for trial users
                    ];
                case 3:
                    text = (_c.sent()).text;
                    if (!(user.plan === "trial")) return [3 /*break*/, 5];
                    return [4 /*yield*/, supabase
                            .from("users")
                            .update({ tokens: user.tokens - 1 })
                            .eq("id", user.id)];
                case 4:
                    _c.sent();
                    _c.label = 5;
                case 5:
                    designSuggestions = void 0;
                    try {
                        designSuggestions = JSON.parse(text);
                    }
                    catch (parseError) {
                        // Enhanced fallback response
                        designSuggestions = {
                            layout: {
                                style: "modern minimalist",
                                arrangement: "asymmetrical balance",
                                hierarchy: ["hero headline", "supporting visual", "body content", "call-to-action"],
                                gridSystem: "12-column responsive grid",
                                spacing: "generous whitespace with 24px base unit"
                            },
                            colorPalette: [
                                {
                                    color: "#0F172A",
                                    name: "Midnight Black",
                                    usage: "Primary text and headers",
                                    psychology: "Authority and sophistication"
                                },
                                {
                                    color: "#3B82F6",
                                    name: "Electric Blue",
                                    usage: "Primary brand color and CTAs",
                                    psychology: "Trust and innovation"
                                },
                                { color: "#06B6D4", name: "Cyan Accent", usage: "Interactive elements", psychology: "Energy and clarity" },
                                {
                                    color: "#F8FAFC",
                                    name: "Pure White",
                                    usage: "Background and negative space",
                                    psychology: "Cleanliness and simplicity"
                                },
                                { color: "#64748B", name: "Slate Gray", usage: "Secondary text", psychology: "Balance and neutrality" },
                                { color: "#F59E0B", name: "Amber Gold", usage: "Highlights and accents", psychology: "Premium and warmth" },
                            ],
                            typography: {
                                primaryFont: "Inter",
                                secondaryFont: "JetBrains Mono",
                                headlineSize: 48,
                                bodySize: 16,
                                fontWeight: "600 for headlines, 400 for body",
                                lineHeight: "1.2 for headlines, 1.6 for body"
                            },
                            content: {
                                headline: "Transform Your Vision Into Reality",
                                subheadline: "Professional design solutions that captivate and convert",
                                bodyText: "Elevate your brand with cutting-edge design that speaks to your audience and drives results.",
                                cta: "Start Creating",
                                tagline: "Where creativity meets strategy"
                            },
                            visualElements: [
                                {
                                    type: "gradient",
                                    description: "Subtle gradient overlay",
                                    position: "background",
                                    purpose: "Add depth and visual interest"
                                },
                                {
                                    type: "geometric",
                                    description: "Abstract geometric shapes",
                                    position: "decorative elements",
                                    purpose: "Modern aesthetic appeal"
                                },
                                {
                                    type: "image",
                                    description: "High-quality hero image",
                                    position: "focal point",
                                    purpose: "Emotional connection"
                                },
                            ],
                            styleDirection: "Contemporary minimalist design with bold typography, strategic use of whitespace, and premium color palette",
                            brandStrategy: "Positioning as innovative, trustworthy, and premium solution for discerning professionals",
                            rawResponse: text
                        };
                    }
                    return [2 /*return*/, server_1.NextResponse.json({
                            success: true,
                            suggestions: designSuggestions,
                            prompt: prompt,
                            tokensRemaining: user.plan === "trial" ? user.tokens - 1 : "unlimited"
                        })];
                case 6:
                    error_1 = _c.sent();
                    console.error("AI Design Generation Error:", error_1);
                    return [2 /*return*/, server_1.NextResponse.json({ error: "Failed to generate design suggestions" }, { status: 500 })];
                case 7: return [2 /*return*/];
            }
        });
    });
}
exports.POST = POST;
