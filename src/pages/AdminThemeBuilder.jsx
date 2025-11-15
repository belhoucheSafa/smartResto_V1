import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import {
  ArrowLeft, Save, Eye, Code, Smartphone, Settings, Image as ImageIcon,
  Palette, Type, Layout, Loader2, Zap, CheckCircle, Plus, Trash2, Move,
  Square, Circle, AlignLeft, Instagram, Facebook, Star, Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const COMPONENT_LIBRARY = [
  { id: "logo", type: "logo", icon: Circle, label: "Logo", color: "bg-purple-500" },
  { id: "heading", type: "heading", icon: Type, label: "Titre", color: "bg-blue-500" },
  { id: "text", type: "text", icon: AlignLeft, label: "Texte", color: "bg-green-500" },
  { id: "button", type: "button", icon: Square, label: "Bouton", color: "bg-orange-500" },
  { id: "image", type: "image", icon: ImageIcon, label: "Image", color: "bg-pink-500" },
  { id: "social", type: "social", icon: Instagram, label: "Réseaux", color: "bg-cyan-500" },
  { id: "menu-card", type: "menu-card", icon: Square, label: "Carte Menu", color: "bg-amber-500" },
];

export default function AdminThemeBuilder() {
  const [theme, setTheme] = useState("light");
  const [previewPage, setPreviewPage] = useState("landing");
  const [selectedElement, setSelectedElement] = useState(null);
  const [leftPanelTab, setLeftPanelTab] = useState("components");
  const [customCode, setCustomCode] = useState({
    html: "",
    css: "",
    jsx: `// Composant React personnalisé
function CustomComponent() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Mon Composant</h2>
      <p>Modifiez ce code pour créer votre UI</p>
    </div>
  );
}`
  });
  
  const [themeConfig, setThemeConfig] = useState({
    name: "Pastel Cream",
    description: "Soft beige tones, rounded sections, minimal transitions",
    version: "2.1",
    primaryColor: "#F6A55C",
    secondaryColor: "#FFB88C",
    backgroundColor: "#FFF8F0",
    textColor: "#1a1a1a",
    fontFamily: "Poppins",
    buttonStyle: "pill",
  });

  const [canvasElements, setCanvasElements] = useState({
    loader: [
      { id: "loader-1", type: "logo", props: { size: 80, color: "#F6A55C", animation: "spin" } }
    ],
    landing: [
      { id: "landing-1", type: "logo", props: { size: 64, color: "#F6A55C" } },
      { id: "landing-2", type: "heading", props: { text: "Bella Italia", fontSize: 24, fontWeight: "bold" } },
      { id: "landing-3", type: "text", props: { text: "Authentic Taste of Italy", fontSize: 14 } },
      { id: "landing-4", type: "button", props: { text: "Voir le Menu", color: "#F6A55C", style: "pill" } },
      { id: "landing-5", type: "social", props: { platforms: ["instagram", "facebook"] } },
    ],
    menu: [
      { id: "menu-1", type: "menu-card", props: { title: "Margherita Pizza", price: "18.5 TND", image: true } },
      { id: "menu-2", type: "menu-card", props: { title: "Pasta Carbonara", price: "15.0 TND", image: true } },
    ]
  });

  const location = useLocation();

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination } = result;

    if (source.droppableId === "component-library" && destination.droppableId === previewPage) {
      const component = COMPONENT_LIBRARY[source.index];
      const newElement = {
        id: `${component.type}-${Date.now()}`,
        type: component.type,
        props: getDefaultProps(component.type)
      };

      setCanvasElements(prev => ({
        ...prev,
        [previewPage]: [...prev[previewPage], newElement]
      }));
    }
    else if (source.droppableId === previewPage && destination.droppableId === previewPage) {
      const items = Array.from(canvasElements[previewPage]);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);

      setCanvasElements(prev => ({
        ...prev,
        [previewPage]: items
      }));
    }
  };

  const getDefaultProps = (type) => {
    switch(type) {
      case "logo":
        return { size: 64, color: themeConfig.primaryColor };
      case "heading":
        return { text: "Nouveau Titre", fontSize: 20, fontWeight: "bold", color: themeConfig.textColor };
      case "text":
        return { text: "Nouveau texte", fontSize: 14, color: themeConfig.textColor };
      case "button":
        return { text: "Bouton", color: themeConfig.primaryColor, style: themeConfig.buttonStyle };
      case "image":
        return { width: 100, height: 100, url: "" };
      case "social":
        return { platforms: ["instagram", "facebook"] };
      case "menu-card":
        return { title: "Nouveau Plat", price: "0.0 TND", image: true };
      default:
        return {};
    }
  };

  const deleteElement = (elementId) => {
    setCanvasElements(prev => ({
      ...prev,
      [previewPage]: prev[previewPage].filter(el => el.id !== elementId)
    }));
    setSelectedElement(null);
  };

  const updateElementProps = (elementId, newProps) => {
    setCanvasElements(prev => ({
      ...prev,
      [previewPage]: prev[previewPage].map(el => 
        el.id === elementId ? { ...el, props: { ...el.props, ...newProps } } : el
      )
    }));
  };

  const renderElement = (element, index, isDragging = false) => {
    const isSelected = selectedElement?.id === element.id;
    const isDarkBg = themeConfig.backgroundColor === "#1a1a1a" || themeConfig.backgroundColor === "#0a0e27";

    const baseClasses = `relative transition-all ${
      isSelected ? "ring-2 ring-purple-500 ring-offset-2" : "hover:ring-2 hover:ring-purple-300"
    } ${isDragging ? "opacity-50" : ""}`;

    switch(element.type) {
      case "logo":
        return (
          <div 
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} rounded-2xl p-4 cursor-pointer`}
            style={{ 
              backgroundColor: `${element.props.color}20`,
              borderColor: element.props.color,
              borderWidth: 2
            }}
          >
            <Palette 
              className="mx-auto" 
              style={{ 
                width: element.props.size, 
                height: element.props.size, 
                color: element.props.color 
              }} 
            />
          </div>
        );

      case "heading":
        return (
          <h3 
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} cursor-pointer p-2 rounded`}
            style={{ 
              fontFamily: themeConfig.fontFamily,
              fontSize: element.props.fontSize,
              fontWeight: element.props.fontWeight,
              color: element.props.color || themeConfig.textColor
            }}
          >
            {element.props.text}
          </h3>
        );

      case "text":
        return (
          <p 
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} cursor-pointer p-2 rounded`}
            style={{ 
              fontSize: element.props.fontSize,
              color: element.props.color || themeConfig.textColor
            }}
          >
            {element.props.text}
          </p>
        );

      case "button":
        return (
          <button
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} py-3 px-6 font-semibold text-sm text-white cursor-pointer`}
            style={{ 
              backgroundColor: element.props.color,
              borderRadius: 
                element.props.style === "pill" ? "9999px" :
                element.props.style === "rounded" ? "12px" :
                element.props.style === "organic" ? "30% 70% 70% 30% / 30% 30% 70% 70%" : "4px"
            }}
          >
            {element.props.text}
          </button>
        );

      case "social":
        return (
          <div 
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} grid grid-cols-2 gap-2 cursor-pointer p-2 rounded`}
          >
            {element.props.platforms.map((platform) => (
              <div 
                key={platform}
                className="py-2 px-3 flex items-center justify-center gap-1 text-xs font-medium rounded-lg"
                style={{
                  backgroundColor: `${themeConfig.primaryColor}20`,
                  color: isDarkBg ? "#ffffff" : themeConfig.primaryColor
                }}
              >
                {platform === "instagram" ? <Instagram className="w-4 h-4" /> : <Facebook className="w-4 h-4" />}
                {platform}
              </div>
            ))}
          </div>
        );

      case "menu-card":
        return (
          <div
            onClick={() => setSelectedElement(element)}
            className={`${baseClasses} rounded-lg overflow-hidden cursor-pointer`}
            style={{
              backgroundColor: isDarkBg ? "#ffffff10" : "#ffffff",
              border: `1px solid ${themeConfig.primaryColor}30`
            }}
          >
            {element.props.image && <div className="h-20 bg-gray-200" />}
            <div className="p-2">
              <div className="font-semibold text-sm mb-1" style={{ color: themeConfig.textColor }}>
                {element.props.title}
              </div>
              <div className="text-xs font-bold" style={{ color: themeConfig.primaryColor }}>
                {element.props.price}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={`min-h-screen ${theme === "dark" ? "bg-zinc-950" : "bg-gray-50"}`}>
        {/* Top Bar */}
        <div className={`border-b px-4 py-3 flex items-center justify-between sticky top-0 z-20 backdrop-blur-xl ${
          theme === "dark" ? "bg-zinc-900/90 border-zinc-800" : "bg-white/90 border-purple-100"
        }`}>
          <div className="flex items-center gap-3">
            <Link to={createPageUrl("AdminMarketplace")}>
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className={`font-bold text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                {themeConfig.name}
              </h1>
              <p className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                Version {themeConfig.version}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className={theme === "dark" ? "border-zinc-700" : ""}>
              <Eye className="w-4 h-4 mr-2" />
              Aperçu
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white">
              <Save className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex h-[calc(100vh-65px)]">
          {/* Left Panel - Component Library & Code Editor */}
          <div className={`w-80 border-r overflow-y-auto ${
            theme === "dark" ? "bg-zinc-900 border-zinc-800" : "bg-white border-purple-100"
          }`}>
            <Tabs value={leftPanelTab} onValueChange={setLeftPanelTab} className="w-full">
              <TabsList className={`w-full grid grid-cols-2 rounded-none ${
                theme === "dark" ? "bg-zinc-800" : "bg-purple-50"
              }`}>
                <TabsTrigger value="components">
                  <Layers className="w-4 h-4 mr-2" />
                  Composants
                </TabsTrigger>
                <TabsTrigger value="code">
                  <Code className="w-4 h-4 mr-2" />
                  Code
                </TabsTrigger>
              </TabsList>

              <TabsContent value="components" className="p-4 mt-0 space-y-6">
                <div>
                  <h3 className={`font-semibold mb-4 flex items-center gap-2 ${
                    theme === "dark" ? "text-zinc-100" : "text-gray-900"
                  }`}>
                    <Plus className="w-5 h-5" />
                    Bibliothèque
                  </h3>

                  <Droppable droppableId="component-library" isDropDisabled={true}>
                    {(provided) => (
                      <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                        {COMPONENT_LIBRARY.map((component, index) => {
                          const Icon = component.icon;
                          return (
                            <Draggable key={component.id} draggableId={component.id} index={index}>
                              {(provided, snapshot) => (
                                <>
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    className={`p-3 rounded-lg border-2 border-dashed cursor-move transition-all ${
                                      snapshot.isDragging 
                                        ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20" 
                                        : theme === "dark"
                                        ? "border-zinc-700 hover:border-purple-500/50 bg-zinc-800/50"
                                        : "border-gray-200 hover:border-purple-300 bg-gray-50"
                                    }`}
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className={`w-10 h-10 rounded-lg ${component.color} flex items-center justify-center`}>
                                        <Icon className="w-5 h-5 text-white" />
                                      </div>
                                      <span className={`font-medium ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                                        {component.label}
                                      </span>
                                    </div>
                                  </div>
                                  {snapshot.isDragging && (
                                    <div className={`p-3 rounded-lg border-2 border-dashed ${
                                      theme === "dark" ? "border-zinc-700 bg-zinc-800/50" : "border-gray-200 bg-gray-50"
                                    }`}>
                                      <div className="flex items-center gap-3 opacity-30">
                                        <div className={`w-10 h-10 rounded-lg ${component.color} flex items-center justify-center`}>
                                          <Icon className="w-5 h-5 text-white" />
                                        </div>
                                        <span className={`font-medium ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                                          {component.label}
                                        </span>
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                            </Draggable>
                          );
                        })}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>

                {/* Theme Settings */}
                <div className="pt-6 border-t space-y-4">
                  <h3 className={`font-semibold mb-4 flex items-center gap-2 ${
                    theme === "dark" ? "text-zinc-100" : "text-gray-900"
                  }`}>
                    <Settings className="w-5 h-5" />
                    Thème Global
                  </h3>

                  <div className="space-y-2">
                    <Label className="text-xs">Couleur Principale</Label>
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={themeConfig.primaryColor}
                        onChange={(e) => setThemeConfig({...themeConfig, primaryColor: e.target.value})}
                        className="w-12 h-8"
                      />
                      <Input
                        value={themeConfig.primaryColor}
                        onChange={(e) => setThemeConfig({...themeConfig, primaryColor: e.target.value})}
                        className={`flex-1 text-xs ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs">Couleur de Fond</Label>
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={themeConfig.backgroundColor}
                        onChange={(e) => setThemeConfig({...themeConfig, backgroundColor: e.target.value})}
                        className="w-12 h-8"
                      />
                      <Input
                        value={themeConfig.backgroundColor}
                        onChange={(e) => setThemeConfig({...themeConfig, backgroundColor: e.target.value})}
                        className={`flex-1 text-xs ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs">Police</Label>
                    <Select value={themeConfig.fontFamily} onValueChange={(value) => setThemeConfig({...themeConfig, fontFamily: value})}>
                      <SelectTrigger className={`text-xs ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Poppins">Poppins</SelectItem>
                        <SelectItem value="Inter">Inter</SelectItem>
                        <SelectItem value="Montserrat">Montserrat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="code" className="p-4 mt-0 space-y-4">
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs mb-2 flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      React / JSX
                    </Label>
                    <Textarea
                      value={customCode.jsx}
                      onChange={(e) => setCustomCode({...customCode, jsx: e.target.value})}
                      className={`font-mono text-xs h-48 ${theme === "dark" ? "bg-zinc-950 border-zinc-700 text-emerald-400" : "bg-gray-50 text-emerald-700"}`}
                      placeholder="// Code React ici"
                    />
                  </div>

                  <div>
                    <Label className="text-xs mb-2 flex items-center gap-2">
                      <Type className="w-4 h-4" />
                      HTML
                    </Label>
                    <Textarea
                      value={customCode.html}
                      onChange={(e) => setCustomCode({...customCode, html: e.target.value})}
                      className={`font-mono text-xs h-32 ${theme === "dark" ? "bg-zinc-950 border-zinc-700 text-blue-400" : "bg-gray-50 text-blue-700"}`}
                      placeholder="<!-- HTML personnalisé -->"
                    />
                  </div>

                  <div>
                    <Label className="text-xs mb-2 flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      CSS
                    </Label>
                    <Textarea
                      value={customCode.css}
                      onChange={(e) => setCustomCode({...customCode, css: e.target.value})}
                      className={`font-mono text-xs h-32 ${theme === "dark" ? "bg-zinc-950 border-zinc-700 text-pink-400" : "bg-gray-50 text-pink-700"}`}
                      placeholder="/* Styles CSS */"
                    />
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white"
                    size="sm"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Appliquer le Code
                  </Button>

                  <div className={`p-3 rounded-lg text-xs ${
                    theme === "dark" ? "bg-amber-900/20 text-amber-400 border border-amber-500/30" : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}>
                    <p className="font-semibold mb-1">💡 Astuce</p>
                    <p>Le code sera injecté dans la préview. Utilisez React pour des composants dynamiques.</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Center Panel - Canvas */}
          <div className="flex-1 flex flex-col">
            <div className={`border-b px-4 py-2 flex items-center justify-center gap-2 ${
              theme === "dark" ? "bg-zinc-900 border-zinc-800" : "bg-white border-purple-100"
            }`}>
              <Button
                variant={previewPage === "loader" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewPage("loader")}
                className={previewPage === "loader" ? "bg-purple-500 hover:bg-purple-600 text-white" : ""}
              >
                <Loader2 className="w-4 h-4 mr-1" />
                Loader
              </Button>
              <Button
                variant={previewPage === "landing" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewPage("landing")}
                className={previewPage === "landing" ? "bg-purple-500 hover:bg-purple-600 text-white" : ""}
              >
                <Smartphone className="w-4 h-4 mr-1" />
                Accueil
              </Button>
              <Button
                variant={previewPage === "menu" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewPage("menu")}
                className={previewPage === "menu" ? "bg-purple-500 hover:bg-purple-600 text-white" : ""}
              >
                <Layout className="w-4 h-4 mr-1" />
                Menu
              </Button>
            </div>

            <div className={`flex-1 flex items-center justify-center p-8 ${
              theme === "dark" ? "bg-zinc-950" : "bg-gray-100"
            }`}>
              <div className="w-full max-w-sm h-[calc(100vh-180px)] rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-800 relative">
                <Droppable droppableId={previewPage}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`h-full p-6 space-y-4 overflow-auto ${
                        snapshot.isDraggingOver ? "bg-purple-500/10" : ""
                      }`}
                      style={{ backgroundColor: themeConfig.backgroundColor }}
                    >
                      {canvasElements[previewPage].map((element, index) => (
                        <Draggable key={element.id} draggableId={element.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              {renderElement(element, index, snapshot.isDragging)}
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      
                      {canvasElements[previewPage].length === 0 && (
                        <div className={`h-full flex items-center justify-center text-center p-8 ${
                          theme === "dark" ? "text-zinc-500" : "text-gray-400"
                        }`}>
                          <div>
                            <Move className="w-12 h-12 mx-auto mb-3 opacity-30" />
                            <p className="text-sm">Glissez des composants ici</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>
          </div>

          {/* Right Panel - Properties */}
          <div className={`w-80 border-l overflow-y-auto ${
            theme === "dark" ? "bg-zinc-900 border-zinc-800" : "bg-white border-purple-100"
          }`}>
            <div className="p-4">
              {selectedElement ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                      Propriétés
                    </h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteElement(selectedElement.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                    {selectedElement.type}
                  </Badge>

                  {selectedElement.type === "heading" && (
                    <>
                      <div className="space-y-2">
                        <Label>Texte</Label>
                        <Input
                          value={selectedElement.props.text}
                          onChange={(e) => updateElementProps(selectedElement.id, { text: e.target.value })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Taille</Label>
                        <Input
                          type="number"
                          value={selectedElement.props.fontSize}
                          onChange={(e) => updateElementProps(selectedElement.id, { fontSize: Number(e.target.value) })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                    </>
                  )}

                  {selectedElement.type === "text" && (
                    <>
                      <div className="space-y-2">
                        <Label>Texte</Label>
                        <Textarea
                          value={selectedElement.props.text}
                          onChange={(e) => updateElementProps(selectedElement.id, { text: e.target.value })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Taille</Label>
                        <Input
                          type="number"
                          value={selectedElement.props.fontSize}
                          onChange={(e) => updateElementProps(selectedElement.id, { fontSize: Number(e.target.value) })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                    </>
                  )}

                  {selectedElement.type === "button" && (
                    <>
                      <div className="space-y-2">
                        <Label>Texte</Label>
                        <Input
                          value={selectedElement.props.text}
                          onChange={(e) => updateElementProps(selectedElement.id, { text: e.target.value })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Couleur</Label>
                        <div className="flex gap-2">
                          <Input
                            type="color"
                            value={selectedElement.props.color}
                            onChange={(e) => updateElementProps(selectedElement.id, { color: e.target.value })}
                            className="w-12 h-10"
                          />
                          <Input
                            value={selectedElement.props.color}
                            className={`flex-1 ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}
                            readOnly
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Style</Label>
                        <Select 
                          value={selectedElement.props.style} 
                          onValueChange={(value) => updateElementProps(selectedElement.id, { style: value })}
                        >
                          <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="rounded">Arrondi</SelectItem>
                            <SelectItem value="pill">Pilule</SelectItem>
                            <SelectItem value="organic">Organique</SelectItem>
                            <SelectItem value="square">Carré</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {selectedElement.type === "logo" && (
                    <>
                      <div className="space-y-2">
                        <Label>Taille</Label>
                        <Input
                          type="number"
                          value={selectedElement.props.size}
                          onChange={(e) => updateElementProps(selectedElement.id, { size: Number(e.target.value) })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Couleur</Label>
                        <div className="flex gap-2">
                          <Input
                            type="color"
                            value={selectedElement.props.color}
                            onChange={(e) => updateElementProps(selectedElement.id, { color: e.target.value })}
                            className="w-12 h-10"
                          />
                          <Input
                            value={selectedElement.props.color}
                            className={`flex-1 ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}
                            readOnly
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {selectedElement.type === "menu-card" && (
                    <>
                      <div className="space-y-2">
                        <Label>Titre</Label>
                        <Input
                          value={selectedElement.props.title}
                          onChange={(e) => updateElementProps(selectedElement.id, { title: e.target.value })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Prix</Label>
                        <Input
                          value={selectedElement.props.price}
                          onChange={(e) => updateElementProps(selectedElement.id, { price: e.target.value })}
                          className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Afficher Image</Label>
                        <Switch
                          checked={selectedElement.props.image}
                          onCheckedChange={(checked) => updateElementProps(selectedElement.id, { image: checked })}
                        />
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className={`text-center py-12 ${theme === "dark" ? "text-zinc-500" : "text-gray-400"}`}>
                  <Settings className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Sélectionnez un élément pour modifier ses propriétés</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
}