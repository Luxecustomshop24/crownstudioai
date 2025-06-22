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
var server_1 = require("next/server");
function POST(request) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, type_1, context, _b, style, systemPrompt, userPrompt, text, error_1;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 3, , 4]);
                    if (!process.env.XAI_API_KEY) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "AI service not configured" }, { status: 503 })];
                    }
                    return [4 /*yield*/, request.json()];
                case 1:
                    _a = _c.sent(), type_1 = _a.type, context = _a.context, _b = _a.style, style = _b === void 0 ? "professional" : _b;
                    if (!type_1 || !context) {
                        return [2 /*return*/, server_1.NextResponse.json({ error: "Type and context are required" }, { status: 400 })];
                    }
                    systemPrompt = "";
                    userPrompt = "";
                    switch (type_1) {
                        case "headline":
                            systemPrompt = "You are a copywriting expert. Generate compelling headlines that are attention-grabbing, clear, and action-oriented. Return only the headline text, no quotes or extra formatting.";
                            userPrompt = "Create a " + style + " headline for: " + context;
                            break;
                        case "description":
                            systemPrompt = "You are a content writer specializing in clear, engaging descriptions. Write concise, benefit-focused copy that connects with the target audience. Return only the description text.";
                            userPrompt = "Write a " + style + " description for: " + context;
                            break;
                        case "cta":
                            systemPrompt = "You are a conversion optimization expert. Create compelling call-to-action text that motivates users to take action. Keep it short (2-4 words). Return only the CTA text.";
                            userPrompt = "Generate a " + style + " call-to-action for: " + context;
                            break;
                        case "social-caption":
                            systemPrompt = "You are a social media expert. Create engaging captions that encourage interaction, include relevant hashtags, and match the platform's tone. Keep it concise and engaging.";
                            userPrompt = "Create a " + style + " social media caption for: " + context;
                            break;
                        default:
                            return [2 /*return*/, server_1.NextResponse.json({ error: "Invalid content type" }, { status: 400 })];
                    }
                    return [4 /*yield*/, ai_1.generateText({
                            model: xai_1.xai("grok-3"),
                            system: systemPrompt,
                            prompt: userPrompt,
                            maxTokens: 200
                        })];
                case 2:
                    text = (_c.sent()).text;
                    return [2 /*return*/, server_1.NextResponse.json({
                            success: true,
                            content: text.trim(),
                            type: type_1,
                            context: context
                        })];
                case 3:
                    error_1 = _c.sent();
                    console.error("AI Content Generation Error:", error_1);
                    return [2 /*return*/, server_1.NextResponse.json({ error: "Failed to generate content" }, { status: 500 })];
                case 4: return [2 /*return*/];
            }
        });
    });
}
exports.POST = POST;
