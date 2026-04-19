import { useState, useEffect } from "react";
import { analyzeGames, analyzeTicket, generateSmartTicket, MatchAnalysis, DeepAnalysis, SmartTicket } from "./lib/gemini";
import { GameInput } from "./components/GameInput";
import { ImageUploader } from "./components/ImageUploader";
import { AnalysisResult } from "./components/AnalysisResult";
import { DeepAnalysisResult } from "./components/DeepAnalysisResult";
import { TicketTab } from "./components/TicketTab";
import { SmartTicketModal } from "./components/SmartTicketModal";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { 
  ShieldCheck, 
  BarChart3, 
  History, 
  Info, 
  LayoutDashboard,
  TrendingUp,
  AlertTriangle,
  Zap,
  Moon,
  Sun,
  Ticket,
  PlusCircle,
  Home,
  ArrowRight,
  Target,
  Sparkles
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function App() {
  const [results, setResults] = useState<MatchAnalysis[]>([]);
  const [deepAnalysisResult, setDeepAnalysisResult] = useState<DeepAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<MatchAnalysis[]>([]);
  const [activeTab, setActiveTab] = useState("image");
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [ticketPreviews, setTicketPreviews] = useState<string[]>([]);
  const [ticketSelections, setTicketSelections] = useState<string[]>([]);
  const [isSmartTicketModalOpen, setIsSmartTicketModalOpen] = useState(false);
  const [smartTicket, setSmartTicket] = useState<SmartTicket | null>(null);
  const [isGeneratingSmartTicket, setIsGeneratingSmartTicket] = useState(false);
  const [clearCounter, setClearCounter] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("theme");
        if (saved) return saved === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
    } catch (e) {
      console.error("Error accessing localStorage:", e);
    }
    return false;
  });

  useEffect(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch (e) {
      console.error("Error setting theme in localStorage:", e);
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const blob = items[i].getAsFile();
          if (!blob) continue;

          const reader = new FileReader();
          reader.onload = (e) => {
            const base64String = e.target?.result as string;
            if (activeTab === "deep") {
              setTicketPreviews(prev => [...prev, base64String].slice(0, 1));
              toast.info("Bilhete colado detectado!");
            } else {
              setImagePreviews(prev => [...prev, base64String].slice(0, 5));
              setActiveTab("image");
              toast.info("Imagem colada detectada! Adicionada à lista.");
            }
          };
          reader.readAsDataURL(blob);
          break;
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  const handleAnalysis = async (input: string | { mimeType: string; data: string }[]) => {
    setIsLoading(true);
    setResults([]);
    setDeepAnalysisResult(null);
    try {
      if (activeTab === "deep") {
        // ... existing logic ...
        const matchStats = imagePreviews.map(img => ({
          mimeType: img.split(";")[0].split(":")[1],
          data: img.split(",")[1]
        }));
        
        const ticketInput = Array.isArray(input) ? input : [];
        const combinedInput = [...matchStats, ...ticketInput];

        if (ticketInput.length === 0) {
          toast.error("Por favor, envie o print do seu bilhete para refinar.");
          return;
        }

        const data = await analyzeTicket(combinedInput);
        setDeepAnalysisResult(data);
        toast.success("Refinamento profundo concluído!");
      } else {
        const data = await analyzeGames(input);
        if (data.length > 0) {
          setResults(data);
          setHistory(prev => [...data, ...prev].slice(0, 20));
          toast.success(`${data.length} jogo(s) analisado(s) com sucesso!`);
        } else {
          toast.error("Nenhum jogo encontrado para análise.");
        }
      }
    } catch (error) {
      toast.error("Erro ao analisar. Tente novamente.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSmartTicket = async () => {
    if (imagePreviews.length === 0) {
      toast.error("Por favor, envie prints dos jogos na aba 'Imagem' primeiro.");
      return;
    }

    setIsGeneratingSmartTicket(true);
    try {
      const matchStats = imagePreviews.map(img => ({
        mimeType: img.split(";")[0].split(":")[1],
        data: img.split(",")[1]
      }));
      const ticket = await generateSmartTicket(matchStats);
      setSmartTicket(ticket);
      setIsSmartTicketModalOpen(true);
      toast.success("Bilhete inteligente gerado com sucesso!");
    } catch (error) {
      toast.error("Erro ao gerar bilhete inteligente.");
      console.error(error);
    } finally {
      setIsGeneratingSmartTicket(false);
    }
  };

  const addToTicket = (selection: string) => {
    setTicketSelections(prev => [...prev, selection]);
    toast.success("Adicionado ao bilhete!");
  };

  const removeFromTicket = (index: number) => {
    setTicketSelections(prev => prev.filter((_, i) => i !== index));
  };

  const clearTicket = () => {
    setTicketSelections([]);
    toast.info("Bilhete limpo.");
  };

  const handleClearAll = () => {
    setResults([]);
    setDeepAnalysisResult(null);
    setImagePreviews([]);
    setTicketPreviews([]);
    setClearCounter(c => c + 1);
    setActiveTab("image");
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info("Telas iniciais restauradas.");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground transition-colors duration-300">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg shadow-blue-200 shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-foreground">FUTSTATIS</h1>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] -mt-1">Futebol & Tênis</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-bold text-muted-foreground uppercase tracking-wider">
            <a href="#" className="text-blue-600 border-b-2 border-blue-600 pb-1">Dashboard</a>
            <a href="#" className="hover:text-foreground transition-colors">Estatísticas</a>
            <a href="#" className="hover:text-foreground transition-colors">Sobre</a>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              onClick={handleGenerateSmartTicket}
              disabled={isGeneratingSmartTicket || isLoading}
              className="hidden sm:flex bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black text-[10px] uppercase tracking-widest h-9 px-4 rounded-full shadow-lg shadow-yellow-200 dark:shadow-none transition-all hover:scale-105"
            >
              {isGeneratingSmartTicket ? (
                <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Zap className="w-4 h-4 mr-2 fill-slate-900" />
              )}
              <span>Gerar Bilhete</span>
            </Button>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Alternar modo escuro"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-full border border-emerald-100 dark:border-emerald-900/30">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-tight">IA Ativa</span>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full mx-auto px-4 sm:px-10 py-6 sm:py-8 pb-24 sm:pb-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Navigation */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-4">
              <div className="p-4 bg-card border border-border rounded-2xl shadow-sm">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 px-2">Menu Principal</p>
                <nav className="space-y-1">
                  <button 
                    onClick={() => setActiveTab("image")}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                      activeTab === "image" ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <BarChart3 className="w-4 h-4" />
                    Imagem
                  </button>
                  <button 
                    onClick={() => setActiveTab("deep")}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                      activeTab === "deep" ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Zap className="w-4 h-4" />
                    Refinar
                  </button>
                  <button 
                    onClick={() => setActiveTab("text")}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                      activeTab === "text" ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Texto
                  </button>
                  <button 
                    onClick={() => setActiveTab("ticket")}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                      activeTab === "ticket" ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <div className="relative flex items-center gap-3">
                      <Ticket className="w-4 h-4" />
                      {ticketSelections.length > 0 && (
                        <span className="absolute -top-1 -right-2 bg-rose-500 text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center border border-card font-bold">
                          {ticketSelections.length}
                        </span>
                      )}
                      Bilhete
                    </div>
                  </button>
                </nav>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                <p className="text-[10px] text-blue-700 dark:text-blue-400 font-black uppercase mb-2">Dica da IA</p>
                <p className="text-[11px] text-blue-600 dark:text-blue-300 leading-relaxed font-medium">
                  Envie prints nítidos para que nossa IA extraia os dados com 100% de precisão.
                </p>
              </div>

              {(results.length > 0 || deepAnalysisResult) && (
                <div className="pt-4">
                  <Button 
                    variant="outline"
                    onClick={handleClearAll}
                    className="w-full h-12 rounded-2xl text-[11px] font-black uppercase tracking-widest text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-900/30 dark:hover:bg-red-900/20 transition-all shadow-sm flex items-center justify-center"
                  >
                    Limpar Análise e Voltar
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Mobile Navigation (Hidden on Desktop) */}
              <div className="hidden sm:flex lg:hidden justify-center mb-12">
                <TabsList className="inline-flex h-14 p-1.5 bg-muted/40 rounded-2xl border border-border/40 backdrop-blur-sm">
                  <TabsTrigger value="image" className="px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest data-[state=active]:bg-card data-[state=active]:text-blue-600 data-[state=active]:shadow-xl transition-all duration-300">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Imagem
                  </TabsTrigger>
                  <TabsTrigger value="deep" className="px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest data-[state=active]:bg-card data-[state=active]:text-blue-600 data-[state=active]:shadow-xl transition-all duration-300">
                    <Zap className="w-4 h-4 mr-2" />
                    Refinar
                  </TabsTrigger>
                  <TabsTrigger value="text" className="px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest data-[state=active]:bg-card data-[state=active]:text-blue-600 data-[state=active]:shadow-xl transition-all duration-300">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Texto
                  </TabsTrigger>
                  <TabsTrigger value="ticket" className="px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest data-[state=active]:bg-card data-[state=active]:text-blue-600 data-[state=active]:shadow-xl transition-all duration-300">
                    <div className="relative flex items-center">
                      <Ticket className="w-4 h-4 mr-2" />
                      {ticketSelections.length > 0 && (
                        <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center border border-card font-bold">
                          {ticketSelections.length}
                        </span>
                      )}
                      Bilhete
                    </div>
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Mobile Bottom Navigation (Preserved) */}
              <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-card/95 backdrop-blur-md border-t border-border pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
                <TabsList className="flex w-full h-20 p-2 bg-transparent border-none items-center justify-around">
                  <TabsTrigger value="image" className="flex-1 flex flex-col items-center justify-center gap-1.5 py-1 rounded-2xl font-black text-[10px] uppercase tracking-tighter data-[state=active]:text-blue-600 data-[state=active]:bg-blue-50/50 dark:data-[state=active]:bg-blue-900/20 transition-all bg-transparent border-none shadow-none">
                    <BarChart3 className="w-6 h-6" />
                    <span>Imagem</span>
                  </TabsTrigger>
                  <TabsTrigger value="deep" className="flex-1 flex flex-col items-center justify-center gap-1.5 py-1 rounded-2xl font-black text-[10px] uppercase tracking-tighter data-[state=active]:text-blue-600 data-[state=active]:bg-blue-50/50 dark:data-[state=active]:bg-blue-900/20 transition-all bg-transparent border-none shadow-none">
                    <Zap className="w-6 h-6" />
                    <span>Refinar</span>
                  </TabsTrigger>
                  <TabsTrigger value="text" className="flex-1 flex flex-col items-center justify-center gap-1.5 py-1 rounded-2xl font-black text-[10px] uppercase tracking-tighter data-[state=active]:text-blue-600 data-[state=active]:bg-blue-50/50 dark:data-[state=active]:bg-blue-900/20 transition-all bg-transparent border-none shadow-none">
                    <LayoutDashboard className="w-6 h-6" />
                    <span>Texto</span>
                  </TabsTrigger>
                  <TabsTrigger value="ticket" className="flex-1 flex flex-col items-center justify-center gap-1.5 py-1 rounded-2xl font-black text-[10px] uppercase tracking-tighter data-[state=active]:text-blue-600 data-[state=active]:bg-blue-50/50 dark:data-[state=active]:bg-blue-900/20 transition-all bg-transparent border-none shadow-none">
                    <div className="relative">
                      <Ticket className="w-6 h-6" />
                      {ticketSelections.length > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-card font-bold animate-in zoom-in">
                          {ticketSelections.length}
                        </span>
                      )}
                    </div>
                    <span>Bilhete</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="grid grid-cols-1 gap-8">
                <TabsContent key="image" value="image" className="mt-0 focus-visible:ring-0">
                {/* ... existing image content ... */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Left Column: Input */}
                  <div className="lg:col-span-3 space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em]">Análise por Imagem</h2>
                      <p className="text-xs text-muted-foreground/70">Envie prints dos jogos para extração automática de dados.</p>
                    </div>
                    <ImageUploader 
                      onImageUpload={(images) => handleAnalysis(images)} 
                      isLoading={isLoading} 
                      previews={imagePreviews}
                      setPreviews={setImagePreviews}
                      hasResults={results.length > 0}
                    />
                    
                    {results.length > 0 && (
                      <div className="lg:hidden pt-2">
                        <Button 
                          variant="outline"
                          onClick={handleClearAll}
                          className="w-full h-12 rounded-2xl text-[11px] font-black uppercase tracking-widest text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-900/30 dark:hover:bg-red-900/20 transition-all shadow-sm"
                        >
                          Limpar Análise e Voltar
                        </Button>
                      </div>
                    )}
                    
                    <div className="hidden lg:block">
                      <DisclaimerAndHistory history={history} tabId="image" />
                    </div>
                  </div>
                  {/* Right Column: Results */}
                  <div className="lg:col-span-9 space-y-6">
                    <ResultsHeader 
                      isLoading={isLoading} 
                      count={results.length} 
                      onClear={() => setResults([])} 
                      activeTab="image"
                    />
                    <div className="grid grid-cols-1 gap-6">
                      <ResultsList 
                        isLoading={isLoading} 
                        results={results} 
                        activeTab="image" 
                        onAddToTicket={addToTicket}
                        onGenerateSmartTicket={handleGenerateSmartTicket}
                        isGeneratingSmartTicket={isGeneratingSmartTicket}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent key="deep" value="deep" className="mt-0 focus-visible:ring-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Left Column: Input */}
                  <div className="lg:col-span-3 space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em]">Refinamento de Bilhete</h2>
                      <p className="text-xs text-muted-foreground/70">Envie o print do seu bilhete pronto para uma análise profunda.</p>
                    </div>
                    <ImageUploader 
                      onImageUpload={(images) => handleAnalysis(images)} 
                      isLoading={isLoading} 
                      previews={ticketPreviews}
                      setPreviews={setTicketPreviews}
                      hasResults={!!deepAnalysisResult}
                    />
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/20">
                      <p className="text-[10px] text-blue-700 dark:text-blue-400 font-black uppercase mb-1">Módulo de Refinamento</p>
                      <p className="text-[11px] text-blue-600 dark:text-blue-300 leading-relaxed font-medium">
                        O sistema usará os dados dos jogos que você já enviou na aba "Imagem" como base para o refinamento do seu bilhete.
                      </p>
                    </div>

                    {deepAnalysisResult && (
                      <div className="lg:hidden pt-2">
                        <Button 
                          variant="outline"
                          onClick={handleClearAll}
                          className="w-full h-12 rounded-2xl text-[11px] font-black uppercase tracking-widest text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-900/30 dark:hover:bg-red-900/20 transition-all shadow-sm"
                        >
                          Limpar Análise e Voltar
                        </Button>
                      </div>
                    )}

                    <div className="hidden lg:block">
                      <DisclaimerAndHistory history={history} tabId="deep" />
                    </div>
                  </div>
                  {/* Right Column: Results */}
                  <div className="lg:col-span-9 space-y-6">
                    <ResultsHeader 
                      isLoading={isLoading} 
                      count={deepAnalysisResult ? 1 : 0} 
                      onClear={() => setDeepAnalysisResult(null)} 
                      activeTab="deep"
                    />
                    <div className="grid grid-cols-1 gap-6">
                      <ResultsList 
                        isLoading={isLoading} 
                        deepAnalysisResult={deepAnalysisResult} 
                        activeTab="deep" 
                        onAddToTicket={addToTicket}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent key="text" value="text" className="mt-0 focus-visible:ring-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Left Column: Input */}
                  <div className="lg:col-span-3 space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em]">Análise por Texto</h2>
                      <p className="text-xs text-muted-foreground/70">Digite os nomes dos times ou cole os dados dos jogos.</p>
                    </div>
                    <GameInput key={clearCounter} onAnalyze={handleAnalysis} isLoading={isLoading} />
                    
                    {results.length > 0 && (
                      <div className="lg:hidden pt-2">
                        <Button 
                          variant="outline"
                          onClick={handleClearAll}
                          className="w-full h-12 rounded-2xl text-[11px] font-black uppercase tracking-widest text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-900/30 dark:hover:bg-red-900/20 transition-all shadow-sm"
                        >
                          Limpar Análise e Voltar
                        </Button>
                      </div>
                    )}

                    <div className="hidden lg:block">
                      <DisclaimerAndHistory history={history} tabId="text" />
                    </div>
                  </div>
                  {/* Right Column: Results */}
                  <div className="lg:col-span-9 space-y-6">
                    <ResultsHeader 
                      isLoading={isLoading} 
                      count={results.length} 
                      onClear={() => setResults([])} 
                      activeTab="text"
                    />
                    <div className="grid grid-cols-1 gap-6">
                      <ResultsList 
                        isLoading={isLoading} 
                        results={results} 
                        activeTab="text" 
                        onAddToTicket={addToTicket}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent key="ticket" value="ticket" className="mt-0 focus-visible:ring-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-12">
                    <TicketTab 
                      selections={ticketSelections} 
                      onRemove={removeFromTicket} 
                      onClear={clearTicket} 
                    />
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
          </div>
        </div>
      </main>

      {/* Floating Action Button (Mobile) - Positioned below IA Ativa */}
      <div className="fixed top-20 right-4 z-40 sm:hidden">
        <Button 
          onClick={handleGenerateSmartTicket}
          disabled={isGeneratingSmartTicket || isLoading}
          className="w-14 h-14 rounded-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 shadow-[0_10px_30px_rgba(234,179,8,0.4)] p-0 flex items-center justify-center border-4 border-card transition-transform active:scale-90"
        >
          {isGeneratingSmartTicket ? (
            <div className="w-6 h-6 border-3 border-slate-900 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Zap className="w-7 h-7 fill-slate-900" />
          )}
        </Button>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 mt-12 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-10 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <TrendingUp className="w-5 h-5" />
            <span className="text-lg font-black tracking-tighter">FUTSTATIS</span>
          </div>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Plataforma de inteligência artificial para análise preditiva de mercados de futebol e tênis. 
            Dados processados em tempo real para máxima precisão.
          </p>
          <div className="pt-4 text-[10px] font-bold text-muted-foreground/40 uppercase tracking-[0.2em]">
            &copy; 2026 FutStatis AI - Todos os direitos reservados
          </div>
        </div>
      </footer>

      <SmartTicketModal 
        isOpen={isSmartTicketModalOpen} 
        onClose={() => setIsSmartTicketModalOpen(false)} 
        ticket={smartTicket}
        onAddToTicket={(selections) => setTicketSelections(prev => [...prev, ...selections])}
      />
    </div>
  );
}

// --- Sub-components for cleaner App.tsx ---

function DisclaimerAndHistory({ history, tabId }: { history: MatchAnalysis[]; tabId: string }) {
  return (
    <div className="space-y-4">
      <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-xl p-3 space-y-1.5">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
          <AlertTriangle className="w-3 h-3" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Aviso Importante</span>
        </div>
        <p className="text-[10px] text-amber-800 dark:text-amber-300 leading-tight">
          As análises são baseadas em estatísticas históricas. O esporte é imprevisível. Aposte com responsabilidade.
        </p>
      </div>

      {history.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2 px-1">
            <History className="w-3 h-3" />
            Histórico
          </h3>
          <ScrollArea className="h-40 rounded-xl border border-border bg-card p-1.5">
            <div className="space-y-1.5">
              {history.map((item, i) => (
                <div key={`${tabId}-history-${i}`} className="p-1.5 rounded-lg hover:bg-muted transition-colors border border-transparent hover:border-border/50">
                  <p className="text-[10px] font-bold text-foreground truncate">{item.game}</p>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-[9px] text-muted-foreground/60">{item.sport} • {item.bestOpportunity}</span>
                    <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400">{item.probabilities.over25}%</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

function ResultsHeader({ 
  isLoading, 
  count, 
  activeTab 
}: { 
  isLoading: boolean; 
  count: number;  
  activeTab: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <h2 className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em]">Resultados da Análise</h2>
        <p className="text-xs text-muted-foreground/70">
          {isLoading ? "Processando Inteligência..." : 
           activeTab === "deep" ? (count > 0 ? "Refinamento profundo concluído." : "Aguardando bilhete...") :
           count > 0 ? `Exibindo ${count} análise(s) detalhada(s).` : 
           "Aguardando entrada de dados..."}
        </p>
      </div>
    </div>
  );
}

function ResultsList({ 
  isLoading, 
  results = [], 
  deepAnalysisResult = null, 
  activeTab, 
  onAddToTicket,
  onGenerateSmartTicket,
  isGeneratingSmartTicket
}: { 
  isLoading: boolean; 
  results?: MatchAnalysis[]; 
  deepAnalysisResult?: DeepAnalysis | null; 
  activeTab: string; 
  onAddToTicket: (selection: string) => void;
  onGenerateSmartTicket?: () => void;
  isGeneratingSmartTicket?: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl border border-border">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-100 dark:border-blue-900/30 border-t-blue-600 rounded-full animate-spin" />
          <Zap className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="mt-6 text-muted-foreground font-black uppercase tracking-widest text-sm">
          Analisando Dados...
        </p>
      </div>
    );
  }

  if (activeTab === "deep" && deepAnalysisResult) {
    return <DeepAnalysisResult analysis={deepAnalysisResult} onAddToTicket={onAddToTicket} />;
  }

  if ((activeTab === "image" || activeTab === "text") && results.length > 0) {
    return (
      <div className="space-y-6">
        {results.map((analysis, index) => (
          <AnalysisResult key={`${activeTab}-${analysis.game}-${index}`} analysis={analysis} onAddToTicket={onAddToTicket} />
        ))}
        
        {activeTab === "image" && onGenerateSmartTicket && (
          <div className="pt-4 flex justify-center">
            <Button 
              onClick={onGenerateSmartTicket}
              disabled={isGeneratingSmartTicket}
              className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black text-xs uppercase tracking-widest h-12 px-8 rounded-2xl shadow-xl shadow-yellow-200 dark:shadow-none transition-all hover:scale-105"
            >
              {isGeneratingSmartTicket ? (
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-3" />
              ) : (
                <Zap className="w-5 h-5 mr-3 fill-slate-900" />
              )}
              Gerar Bilhete com base nestes dados
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl border-2 border-dashed border-border">
      <div className="bg-muted p-6 rounded-full mb-4">
        <Info className="w-12 h-12 text-muted-foreground/30" />
      </div>
      <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm text-center px-8">
        Nenhuma análise ativa.<br/>
        <span className="text-xs font-normal lowercase tracking-normal mt-2 block">
          Use os controles à esquerda para iniciar.
        </span>
      </p>
    </div>
  );
}
