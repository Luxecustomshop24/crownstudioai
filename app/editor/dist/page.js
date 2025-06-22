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
var input_1 = require("@/components/ui/input");
var separator_1 = require("@/components/ui/separator");
var luxe_logo_1 = require("@/components/luxe-logo");
var token_display_1 = require("@/components/token-display");
var lucide_react_1 = require("lucide-react");
var ai_design_agent_1 = require("@/components/ai-design-agent");
var template_gallery_1 = require("@/components/template-gallery");
var layer_panel_1 = require("@/components/layer-panel");
var properties_panel_1 = require("@/components/properties-panel");
function EditorPage() {
    var _a = react_1.useState([]), elements = _a[0], setElements = _a[1];
    var _b = react_1.useState(null), selectedElement = _b[0], setSelectedElement = _b[1];
    var _c = react_1.useState("select"), tool = _c[0], setTool = _c[1];
    var _d = react_1.useState(false), showAI = _d[0], setShowAI = _d[1];
    var _e = react_1.useState(false), showTemplates = _e[0], setShowTemplates = _e[1];
    var _f = react_1.useState(100), zoom = _f[0], setZoom = _f[1];
    var _g = react_1.useState(false), showGrid = _g[0], setShowGrid = _g[1];
    var _h = react_1.useState(false), showRulers = _h[0], setShowRulers = _h[1];
    var canvasRef = react_1.useRef(null);
    var addElement = function (type) {
        var newElement = {
            id: "element-" + Date.now(),
            type: type,
            x: 100,
            y: 100,
            width: type === "text" ? 200 : 150,
            height: type === "text" ? 50 : 150,
            content: type === "text" ? "Your royal text here" : undefined,
            src: type === "image" ? "/placeholder.svg?height=150&width=150" : undefined,
            color: type === "text" ? "#FFD700" : "#FFD700",
            backgroundColor: type === "shape" ? "#1a1a1a" : "transparent",
            fontSize: type === "text" ? 24 : undefined,
            fontFamily: type === "text" ? "Inter" : undefined,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false
        };
        setElements(__spreadArrays(elements, [newElement]));
        setSelectedElement(newElement.id);
    };
    var updateElement = function (id, updates) {
        setElements(elements.map(function (el) { return (el.id === id ? __assign(__assign({}, el), updates) : el); }));
    };
    var deleteElement = function (id) {
        setElements(elements.filter(function (el) { return el.id !== id; }));
        if (selectedElement === id) {
            setSelectedElement(null);
        }
    };
    var duplicateElement = function (id) {
        var element = elements.find(function (el) { return el.id === id; });
        if (element) {
            var newElement = __assign(__assign({}, element), { id: "element-" + Date.now(), x: element.x + 20, y: element.y + 20 });
            setElements(__spreadArrays(elements, [newElement]));
        }
    };
    var selectedElementData = elements.find(function (el) { return el.id === selectedElement; });
    var handleApplyPalette = react_1.useCallback(function (palette) {
        console.log("Applying royal palette:", palette);
    }, []);
    var handleApplyContent = react_1.useCallback(function (content) {
        console.log("Applying royal content:", content);
    }, []);
    return (React.createElement("div", { className: "h-screen flex flex-col bg-gradient-to-br from-slate-950 to-gray-900" },
        React.createElement("header", { className: "bg-black/40 backdrop-blur-xl border-b border-yellow-500/30 px-4 py-3 flex items-center justify-between" },
            React.createElement("div", { className: "flex items-center space-x-4" },
                React.createElement(luxe_logo_1.LuxeLogo, { size: "sm" }),
                React.createElement(separator_1.Separator, { orientation: "vertical", className: "h-6 bg-yellow-500/30" }),
                React.createElement(input_1.Input, { placeholder: "Untitled Royal Design", className: "w-48 border-0 bg-black/20 text-white placeholder:text-gray-400" })),
            React.createElement("div", { className: "flex items-center space-x-3" },
                React.createElement(token_display_1.TokenDisplay, null),
                React.createElement(separator_1.Separator, { orientation: "vertical", className: "h-6 bg-yellow-500/30" }),
                React.createElement(button_1.Button, { variant: "outline", size: "sm", className: "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                    React.createElement(lucide_react_1.Undo, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: "outline", size: "sm", className: "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                    React.createElement(lucide_react_1.Redo, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: "outline", size: "sm", className: "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                    React.createElement(lucide_react_1.Save, { className: "w-4 h-4 mr-1" }),
                    "Save"),
                React.createElement(button_1.Button, { size: "sm", className: "bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-semibold" },
                    React.createElement(lucide_react_1.Download, { className: "w-4 h-4 mr-1" }),
                    "Export"))),
        React.createElement("div", { className: "flex-1 flex" },
            React.createElement("div", { className: "w-16 bg-black/20 backdrop-blur-xl border-r border-yellow-500/20 flex flex-col items-center py-4 space-y-2" },
                React.createElement(button_1.Button, { variant: tool === "select" ? "default" : "ghost", size: "sm", onClick: function () { return setTool("select"); }, className: "w-10 h-10 p-0 " + (tool === "select" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Move, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: tool === "text" ? "default" : "ghost", size: "sm", onClick: function () { return setTool("text"); }, className: "w-10 h-10 p-0 " + (tool === "text" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Type, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: tool === "image" ? "default" : "ghost", size: "sm", onClick: function () { return setTool("image"); }, className: "w-10 h-10 p-0 " + (tool === "image" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.ImageIcon, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: tool === "rectangle" ? "default" : "ghost", size: "sm", onClick: function () { return setTool("rectangle"); }, className: "w-10 h-10 p-0 " + (tool === "rectangle" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Square, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: tool === "circle" ? "default" : "ghost", size: "sm", onClick: function () { return setTool("circle"); }, className: "w-10 h-10 p-0 " + (tool === "circle" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Circle, { className: "w-4 h-4" })),
                React.createElement(separator_1.Separator, { className: "w-8 bg-yellow-500/30" }),
                React.createElement(button_1.Button, { variant: "ghost", size: "sm", onClick: function () { return setShowAI(!showAI); }, className: "w-10 h-10 p-0 " + (showAI ? "bg-yellow-500/20 text-yellow-400" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Wand2, { className: "w-4 h-4" })),
                React.createElement(button_1.Button, { variant: "ghost", size: "sm", onClick: function () { return setShowTemplates(!showTemplates); }, className: "w-10 h-10 p-0 " + (showTemplates ? "bg-yellow-500/20 text-yellow-400" : "text-yellow-400 hover:bg-yellow-500/10") },
                    React.createElement(lucide_react_1.Grid, { className: "w-4 h-4" }))),
            React.createElement("div", { className: "w-64 bg-black/20 backdrop-blur-xl border-r border-yellow-500/20" },
                showAI && (React.createElement(ai_design_agent_1.AIDesignAgent, { onAddElement: addElement, onApplyPalette: handleApplyPalette, onApplyContent: handleApplyContent })),
                showTemplates && (React.createElement(template_gallery_1.TemplateGallery, { onSelectTemplate: function (template) {
                        setElements(template.elements);
                        setShowTemplates(false);
                    } })),
                !showAI && !showTemplates && (React.createElement("div", { className: "p-4" },
                    React.createElement("h3", { className: "font-semibold mb-4 text-yellow-400" }, "Royal Tools"),
                    React.createElement("div", { className: "space-y-2" },
                        React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10", onClick: function () { return addElement("text"); } },
                            React.createElement(lucide_react_1.Type, { className: "w-4 h-4 mr-2" }),
                            "Add Royal Text"),
                        React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10", onClick: function () { return addElement("image"); } },
                            React.createElement(lucide_react_1.ImageIcon, { className: "w-4 h-4 mr-2" }),
                            "Add Image"),
                        React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10", onClick: function () { return addElement("rectangle"); } },
                            React.createElement(lucide_react_1.Square, { className: "w-4 h-4 mr-2" }),
                            "Add Rectangle"),
                        React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10", onClick: function () { return addElement("circle"); } },
                            React.createElement(lucide_react_1.Circle, { className: "w-4 h-4 mr-2" }),
                            "Add Circle"))))),
            React.createElement("div", { className: "flex-1 flex flex-col" },
                React.createElement("div", { className: "bg-black/20 backdrop-blur-xl border-b border-yellow-500/20 px-4 py-2 flex items-center justify-between" },
                    React.createElement("div", { className: "flex items-center space-x-2" },
                        React.createElement(button_1.Button, { variant: showGrid ? "default" : "outline", size: "sm", onClick: function () { return setShowGrid(!showGrid); }, className: showGrid
                                ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black"
                                : "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                            React.createElement(lucide_react_1.Grid, { className: "w-4 h-4" })),
                        React.createElement(button_1.Button, { variant: showRulers ? "default" : "outline", size: "sm", onClick: function () { return setShowRulers(!showRulers); }, className: showRulers
                                ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black"
                                : "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                            React.createElement(lucide_react_1.Ruler, { className: "w-4 h-4" }))),
                    React.createElement("div", { className: "flex items-center space-x-2" },
                        React.createElement(button_1.Button, { variant: "outline", size: "sm", onClick: function () { return setZoom(Math.max(25, zoom - 25)); }, className: "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                            React.createElement(lucide_react_1.ZoomOut, { className: "w-4 h-4" })),
                        React.createElement("span", { className: "text-sm font-medium w-12 text-center text-yellow-400" },
                            zoom,
                            "%"),
                        React.createElement(button_1.Button, { variant: "outline", size: "sm", onClick: function () { return setZoom(Math.min(400, zoom + 25)); }, className: "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" },
                            React.createElement(lucide_react_1.ZoomIn, { className: "w-4 h-4" })))),
                React.createElement("div", { className: "flex-1 overflow-auto bg-gradient-to-br from-gray-800 to-gray-900 p-8" },
                    React.createElement("div", { className: "mx-auto bg-white shadow-2xl shadow-yellow-500/10 border border-yellow-500/20", style: { width: "800px", height: "600px", position: "relative" } },
                        showGrid && (React.createElement("div", { className: "absolute inset-0 opacity-20", style: {
                                backgroundImage: "linear-gradient(#FFD700 1px, transparent 1px), linear-gradient(90deg, #FFD700 1px, transparent 1px)",
                                backgroundSize: "20px 20px"
                            } })),
                        React.createElement("div", { ref: canvasRef, className: "relative w-full h-full overflow-hidden", style: { transform: "scale(" + zoom / 100 + ")", transformOrigin: "top left" } }, elements.map(function (element) { return (React.createElement("div", { key: element.id, className: "absolute cursor-pointer border-2 " + (selectedElement === element.id
                                ? "border-yellow-500 shadow-lg shadow-yellow-500/25"
                                : "border-transparent") + " " + (!element.visible ? "opacity-50" : ""), style: {
                                left: element.x,
                                top: element.y,
                                width: element.width,
                                height: element.height,
                                transform: "rotate(" + (element.rotation || 0) + "deg)",
                                opacity: element.opacity || 1
                            }, onClick: function () { return setSelectedElement(element.id); } },
                            element.type === "text" && (React.createElement("div", { className: "w-full h-full flex items-center justify-center", style: {
                                    color: element.color,
                                    fontSize: element.fontSize,
                                    fontFamily: element.fontFamily,
                                    backgroundColor: element.backgroundColor
                                } }, element.content)),
                            element.type === "image" && (React.createElement("img", { src: element.src || "/placeholder.svg", alt: "Canvas element", className: "w-full h-full object-cover" })),
                            element.type === "shape" && (React.createElement("div", { className: "w-full h-full " + (element.type === "circle" ? "rounded-full" : ""), style: {
                                    backgroundColor: element.backgroundColor,
                                    border: "2px solid " + element.color
                                } })))); }))))),
            React.createElement("div", { className: "w-80 bg-black/20 backdrop-blur-xl border-l border-yellow-500/20 flex flex-col" },
                React.createElement("div", { className: "p-4 border-b border-yellow-500/20" },
                    React.createElement("div", { className: "flex items-center space-x-2" },
                        React.createElement(lucide_react_1.Layers, { className: "w-5 h-5 text-yellow-500" }),
                        React.createElement("h3", { className: "font-semibold text-yellow-400" }, "Layers"))),
                React.createElement(layer_panel_1.LayerPanel, { elements: elements, selectedElement: selectedElement, onSelectElement: setSelectedElement, onUpdateElement: updateElement, onDeleteElement: deleteElement, onDuplicateElement: duplicateElement }),
                selectedElementData && (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "p-4 border-b border-yellow-500/20" },
                        React.createElement("div", { className: "flex items-center space-x-2" },
                            React.createElement(lucide_react_1.Settings, { className: "w-5 h-5 text-yellow-500" }),
                            React.createElement("h3", { className: "font-semibold text-yellow-400" }, "Properties"))),
                    React.createElement(properties_panel_1.PropertiesPanel, { element: selectedElementData, onUpdateElement: function (updates) { return updateElement(selectedElementData.id, updates); } })))))));
}
exports["default"] = EditorPage;
