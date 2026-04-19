import React from "react";
import { MatchAnalysis } from "@/lib/gemini";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { 
  Trophy, 
  TrendingUp, 
  TrendingDown, 
  Share2, 
  MessageSquare, 
  Send,
  AlertCircle,
  CheckCircle2,
  Users,
  ShieldCheck,
  Layers,
  Target,
  BarChart2,
  Plus,
  Zap,
  Swords,
  Timer,
  Activity,
  ChevronDown,
  ChevronUp,
  Scale,
  History as HistoryIcon,
  Flag
} from "lucide-react";

interface AnalysisResultProps {
  analysis: MatchAnalysis;
  onAddToTicket?: (selection: string) => void;
}

const CollapsibleSection: React.FC<{ 
  title: string; 
  icon: React.ReactNode; 
  children: React.ReactNode; 
  defaultOpen?: boolean;
  badge?: string;
  forceToggle?: number;
  forceState?: boolean;
}> = ({ title, icon, children, defaultOpen = false, badge, forceToggle, forceState }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  React.useEffect(() => {
    if (forceToggle !== undefined) {
      setIsOpen(forceState ?? false);
    }
  }, [forceToggle, forceState]);

  return (
    <div className={cn(
      "border border-border/50 rounded-2xl overflow-hidden transition-all duration-300",
      isOpen ? "bg-card/80 shadow-md" : "bg-card/40 hover:bg-card/60"
    )}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 transition-colors group"
      >
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-lg transition-colors",
            isOpen ? "bg-blue-500 text-white" : "bg-muted text-foreground"
          )}>
            {icon}
          </div>
          <div className="text-left">
            <h3 className="text-xs font-black uppercase tracking-widest text-foreground">{title}</h3>
            {badge && <span className="text-[9px] font-bold text-blue-500 uppercase">{badge}</span>}
          </div>
        </div>
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border",
          isOpen 
            ? "bg-blue-500 border-blue-400 text-white rotate-180 shadow-lg shadow-blue-500/20" 
            : "bg-muted/50 border-border text-muted-foreground group-hover:border-blue-300 group-hover:text-blue-500"
        )}>
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>
      {isOpen && (
        <div className="p-4 pt-0 animate-in slide-in-from-top-2 duration-300">
          <Separator className="mb-4 bg-border/30" />
          {children}
        </div>
      )}
    </div>
  );
};

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, onAddToTicket }) => {
  const [forceToggle, setForceToggle] = React.useState(0);
  const [forceState, setForceState] = React.useState(false);

  const handleToggleAll = (state: boolean) => {
    setForceState(state);
    setForceToggle(prev => prev + 1);
  };

  const handleAdd = (label: string) => {
    if (onAddToTicket) {
      onAddToTicket(`${analysis.game}: ${label}`);
    }
  };

  const shareOnWhatsApp = () => {
    const text = `🔥 ANÁLISE PROFISSIONAL 🔥\nJogo: ${analysis.game}\n\n🎯 Entrada:\n${analysis.bestOpportunity}\n\n📊 Probabilidade: ${analysis.probabilities.over25}%\n📈 Confiança: ${analysis.confidence}\n\n💰 Análise baseada nos últimos 10 jogos`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareOnTelegram = () => {
    const text = `🔥 ANÁLISE PROFISSIONAL 🔥\nJogo: ${analysis.game}\n\n🎯 Entrada:\n${analysis.bestOpportunity}\n\n📊 Probabilidade: ${analysis.probabilities.over25}%\n📈 Confiança: ${analysis.confidence}\n\n💰 Análise baseada nos últimos 10 jogos`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const getConfidenceColor = (conf: string) => {
    switch (conf) {
      case "Muito Alto": return "bg-emerald-500 hover:bg-emerald-600";
      case "Alto": return "bg-blue-500 hover:bg-blue-600";
      case "Médio": return "bg-amber-500 hover:bg-amber-600";
      default: return "bg-slate-500 hover:bg-slate-600";
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="overflow-hidden border-border shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card">
        <CardHeader className="bg-muted/30 border-b border-border/50">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">📌 Jogo</p>
                <CardTitle className="text-xl font-bold text-foreground">{analysis.game}</CardTitle>
              </div>
              <Badge className={`${getConfidenceColor(analysis.confidence)} text-white border-none shadow-sm`}>
                Confiança: {analysis.confidence}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="xs" 
                onClick={() => handleToggleAll(true)}
                className="h-7 text-[10px] font-black uppercase tracking-tighter bg-blue-500/10 text-blue-600 border-blue-200 hover:bg-blue-500 hover:text-white transition-all"
              >
                <ChevronDown className="w-3 h-3 mr-1 rotate-180" />
                Expandir Tudo
              </Button>
              <Button 
                variant="outline" 
                size="xs" 
                onClick={() => handleToggleAll(false)}
                className="h-7 text-[10px] font-black uppercase tracking-tighter bg-slate-500/10 text-slate-600 border-slate-200 hover:bg-slate-500 hover:text-white transition-all"
              >
                <ChevronDown className="w-3 h-3 mr-1" />
                Recolher Tudo
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-6 space-y-6">
          {/* Team Stats */}
          <CollapsibleSection 
            title="Estatísticas dos Times" 
            icon={<Users className="w-4 h-4" />} 
            badge="Últimos Jogos"
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TeamStatCard team={analysis.teamStats.home} type="Home" sport={analysis.sport} />
              <TeamStatCard team={analysis.teamStats.away} type="Away" sport={analysis.sport} />
            </div>
          </CollapsibleSection>

          {/* Golden Bars Section */}
          <CollapsibleSection 
            title="Barras de Segurança Máxima" 
            icon={<Zap className="w-4 h-4 fill-amber-500 text-amber-500" />}
            badge="IA Preditiva"
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="space-y-8">
              {/* Goals Golden Pair */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  <span>Segurança em Gols (Over & Under)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Golden Over Gols</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.goals.over.label} 
                      value={analysis.probabilities.golden.goals.over.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Gols: ${analysis.probabilities.golden.goals.over.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.goals.over.description}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Golden Under Gols</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.goals.under.label} 
                      value={analysis.probabilities.golden.goals.under.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Gols: ${analysis.probabilities.golden.goals.under.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.goals.under.description}</p>
                  </div>
                </div>
              </div>

              {/* Corners Golden Pair */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                  <BarChart2 className="w-3 h-3" />
                  <span>Segurança em Escanteios (Over & Under)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Golden Over Cantos</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.corners.over.label} 
                      value={analysis.probabilities.golden.corners.over.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Escanteios: ${analysis.probabilities.golden.corners.over.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.corners.over.description}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Golden Under Cantos</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.corners.under.label} 
                      value={analysis.probabilities.golden.corners.under.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Escanteios: ${analysis.probabilities.golden.corners.under.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.corners.under.description}</p>
                  </div>
                </div>
              </div>

              {/* Cards Golden Pair */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                  <AlertCircle className="w-3 h-3" />
                  <span>Segurança em Cartões (Over & Under)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Golden Over Cartões</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.cards.over.label} 
                      value={analysis.probabilities.golden.cards.over.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Cartões: ${analysis.probabilities.golden.cards.over.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.cards.over.description}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Golden Under Cartões</p>
                    <ProbabilityItem 
                      label={analysis.probabilities.golden.cards.under.label} 
                      value={analysis.probabilities.golden.cards.under.value} 
                      color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                      onAdd={() => handleAdd(`Cartões: ${analysis.probabilities.golden.cards.under.label}`)} 
                    />
                    <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.cards.under.description}</p>
                  </div>
                </div>
              </div>

              {/* Offsides Golden Pair */}
              {analysis.probabilities.golden.offsides && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                    <Flag className="w-3 h-3" />
                    <span>Segurança em Impedimentos (Over & Under)</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Golden Over Impedimentos</p>
                      <ProbabilityItem 
                        label={analysis.probabilities.golden.offsides.over.label} 
                        value={analysis.probabilities.golden.offsides.over.value} 
                        color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                        onAdd={() => handleAdd(`Impedimentos: ${analysis.probabilities.golden.offsides.over.label}`)} 
                      />
                      <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.offsides.over.description}</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Golden Under Impedimentos</p>
                      <ProbabilityItem 
                        label={analysis.probabilities.golden.offsides.under.label} 
                        value={analysis.probabilities.golden.offsides.under.value} 
                        color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                        onAdd={() => handleAdd(`Impedimentos: ${analysis.probabilities.golden.offsides.under.label}`)} 
                      />
                      <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.offsides.under.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Shots Golden Pair */}
              {analysis.probabilities.golden.shots && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                    <Target className="w-3 h-3" />
                    <span>Segurança em Chutes no Gol (Over & Under)</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Golden Over Chutes Gol</p>
                      <ProbabilityItem 
                        label={analysis.probabilities.golden.shots.over.label} 
                        value={analysis.probabilities.golden.shots.over.value} 
                        color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                        onAdd={() => handleAdd(`Chutes no Gol: ${analysis.probabilities.golden.shots.over.label}`)} 
                      />
                      <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.shots.over.description}</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Golden Under Chutes Gol</p>
                      <ProbabilityItem 
                        label={analysis.probabilities.golden.shots.under.label} 
                        value={analysis.probabilities.golden.shots.under.value} 
                        color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                        onAdd={() => handleAdd(`Chutes no Gol: ${analysis.probabilities.golden.shots.under.label}`)} 
                      />
                      <p className="text-[9px] text-muted-foreground italic">{analysis.probabilities.golden.shots.under.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Extra Security Bars */}
              {analysis.maxSecurityBars && analysis.maxSecurityBars.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-amber-200/30">
                  <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                    <Zap className="w-3 h-3" />
                    <span>Oportunidades de Segurança Extra</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {analysis.maxSecurityBars.map((bar, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] font-black text-amber-600 uppercase tracking-tighter">
                            {bar.category}: {bar.label}
                          </p>
                          <span className="text-[10px] font-black text-amber-600">{bar.value}%</span>
                        </div>
                        <ProbabilityItem 
                          label={bar.description} 
                          value={bar.value} 
                          color="bg-gradient-to-r from-amber-400 to-yellow-600" 
                          onAdd={() => handleAdd(`${bar.category}: ${bar.label}`)} 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Probabilities Section */}
          <CollapsibleSection 
            title="Probabilidades de Gols" 
            icon={<TrendingUp className="w-4 h-4" />}
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  <span>Mercados Over (Gols)</span>
                </div>
                <div className="space-y-3">
                  <ProbabilityItem label="Gols Over 1.5" value={analysis.probabilities.over15} color="bg-emerald-500" onAdd={() => handleAdd("Gols: Over 1.5")} />
                  <ProbabilityItem label="Gols Over 2.5" value={analysis.probabilities.over25} color="bg-emerald-400" onAdd={() => handleAdd("Gols: Over 2.5")} />
                  <ProbabilityItem label="Gols Over 3.5" value={analysis.probabilities.over35} color="bg-emerald-300" onAdd={() => handleAdd("Gols: Over 3.5")} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest">
                  <TrendingDown className="w-3 h-3" />
                  <span>Mercados Under (Gols)</span>
                </div>
                <div className="space-y-3">
                  <ProbabilityItem label="Gols Under 1.5" value={analysis.probabilities.under15} color="bg-blue-300" onAdd={() => handleAdd("Gols: Under 1.5")} />
                  <ProbabilityItem label="Gols Under 2.5" value={analysis.probabilities.under25} color="bg-blue-400" onAdd={() => handleAdd("Gols: Under 2.5")} />
                  <ProbabilityItem label="Gols Under 3.5" value={analysis.probabilities.under35} color="bg-blue-500" onAdd={() => handleAdd("Gols: Under 3.5")} />
                  <ProbabilityItem label="Gols Under 4.5" value={analysis.probabilities.under45} color="bg-blue-600" onAdd={() => handleAdd("Gols: Under 4.5")} />
                </div>
              </div>

              <div className="md:col-span-2 pt-2">
                <ProbabilityItem 
                  label="Ambos Marcam (BTTS)" 
                  value={analysis.probabilities.btts} 
                  color="bg-amber-400" 
                  onAdd={() => handleAdd("Gols: Ambos Marcam")} 
                />
              </div>
            </div>
          </CollapsibleSection>

          {/* Half Stats Section */}
          {analysis.halfStats && (
            <CollapsibleSection 
              title="Análise por Tempo" 
              icon={<Timer className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">1º Tempo (HT)</span>
                    <span className="text-[10px] font-bold text-muted-foreground">Média: {analysis.halfStats.firstHalf.avgGoals.toFixed(2)}</span>
                  </div>
                  <div className="space-y-3">
                    <ProbabilityItem label="Over 0.5 HT" value={analysis.halfStats.firstHalf.over05} color="bg-indigo-400" onAdd={() => handleAdd("1º Tempo: Over 0.5")} />
                    <ProbabilityItem label="Over 1.5 HT" value={analysis.halfStats.firstHalf.over15} color="bg-indigo-500" onAdd={() => handleAdd("1º Tempo: Over 1.5")} />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest">2º Tempo (FT)</span>
                    <span className="text-[10px] font-bold text-muted-foreground">Média: {analysis.halfStats.secondHalf.avgGoals.toFixed(2)}</span>
                  </div>
                  <div className="space-y-3">
                    <ProbabilityItem label="Over 0.5 2T" value={analysis.halfStats.secondHalf.over05} color="bg-purple-400" onAdd={() => handleAdd("2º Tempo: Over 0.5")} />
                    <ProbabilityItem label="Over 1.5 2T" value={analysis.halfStats.secondHalf.over15} color="bg-purple-500" onAdd={() => handleAdd("2º Tempo: Over 1.5")} />
                  </div>
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Corners & Cards Section */}
          <CollapsibleSection 
            title="Escanteios e Cartões" 
            icon={<BarChart2 className="w-4 h-4" />}
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-600">
                  <BarChart2 className="w-3 h-3" />
                  <span>Escanteios (Top 3 Over vs Top 3 Under)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Melhores Over</p>
                    {analysis.probabilities.corners.over.map((item, i) => (
                      <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-cyan-500" onAdd={() => handleAdd(`Escanteios: ${item.label}`)} />
                    ))}
                  </div>
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Melhores Under</p>
                    {analysis.probabilities.corners.under.map((item, i) => (
                      <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-cyan-300" onAdd={() => handleAdd(`Escanteios: ${item.label}`)} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-yellow-600">
                  <AlertCircle className="w-3 h-3" />
                  <span>Cartões (Top 3 Over vs Top 3 Under)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">🔝 Melhores Over</p>
                    {analysis.probabilities.cards.over.map((item, i) => (
                      <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-yellow-500" onAdd={() => handleAdd(`Cartões: ${item.label}`)} />
                    ))}
                  </div>
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold text-blue-600 uppercase tracking-tighter">🔝 Melhores Under</p>
                    {analysis.probabilities.cards.under.map((item, i) => (
                      <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-yellow-300" onAdd={() => handleAdd(`Cartões: ${item.label}`)} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Offsides Section */}
          {analysis.offsides && (
            <CollapsibleSection 
              title="Impedimentos" 
              icon={<Flag className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-muted/30 border border-border/50 text-center">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase mb-1">Média Casa</p>
                    <p className="text-lg font-black">{analysis.offsides.avgHome.toFixed(1)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/30 border border-border/50 text-center">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase mb-1">Média Fora</p>
                    <p className="text-lg font-black">{analysis.offsides.avgAway.toFixed(1)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analysis.offsides.probabilityOver.map((item, i) => (
                    <ProbabilityItem 
                      key={i} 
                      label={item.label} 
                      value={item.value} 
                      color="bg-rose-400" 
                      onAdd={() => handleAdd(`Impedimentos: ${item.label}`)} 
                    />
                  ))}
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Shots & Shots on Goal Section */}
          {analysis.shots && (
            <CollapsibleSection 
              title="Chutes e Chutes no Gol" 
              icon={<Target className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="space-y-8">
                {/* Shots on Goal Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-600">
                    <Target className="w-3 h-3" />
                    <span>Chutes no Gol (On Target)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/20 text-center">
                      <p className="text-[9px] font-bold text-orange-600 uppercase mb-1">Média Casa</p>
                      <p className="text-lg font-black text-orange-700 dark:text-orange-400">{analysis.shots.onGoal.avgHome.toFixed(1)}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/20 text-center">
                      <p className="text-[9px] font-bold text-orange-600 uppercase mb-1">Média Fora</p>
                      <p className="text-lg font-black text-orange-700 dark:text-orange-400">{analysis.shots.onGoal.avgAway.toFixed(1)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysis.shots.onGoal.probabilityOver.map((item, i) => (
                      <ProbabilityItem 
                        key={i} 
                        label={item.label} 
                        value={item.value} 
                        color="bg-orange-500" 
                        onAdd={() => handleAdd(`Chutes no Gol: ${item.label}`)} 
                      />
                    ))}
                  </div>
                  
                  {analysis.probabilities.shotsOnTarget && (
                    <div className="pt-4 space-y-4">
                      <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-orange-600/70">
                        <span>Melhores Linhas (Top 3)</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-[8px] font-bold text-emerald-600/80 uppercase tracking-tighter">🔝 Over</p>
                          {analysis.probabilities.shotsOnTarget.over.map((item, i) => (
                            <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-orange-500" onAdd={() => handleAdd(`Chutes no Gol: ${item.label}`)} />
                          ))}
                        </div>
                        <div className="space-y-2">
                          <p className="text-[8px] font-bold text-blue-600/80 uppercase tracking-tighter">🔝 Under</p>
                          {analysis.probabilities.shotsOnTarget.under.map((item, i) => (
                            <ProbabilityItem key={i} label={item.label} value={item.value} color="bg-orange-300" onAdd={() => handleAdd(`Chutes no Gol: ${item.label}`)} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Separator className="bg-border/30" />

                {/* Total Shots Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600">
                    <Activity className="w-3 h-3" />
                    <span>Chutes Totais</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-900/20 text-center">
                      <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">Média Casa</p>
                      <p className="text-lg font-black text-slate-700 dark:text-slate-400">{analysis.shots.avgHome.toFixed(1)}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-900/20 text-center">
                      <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">Média Fora</p>
                      <p className="text-lg font-black text-slate-700 dark:text-slate-400">{analysis.shots.avgAway.toFixed(1)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysis.shots.probabilityOver.map((item, i) => (
                      <ProbabilityItem 
                        key={i} 
                        label={item.label} 
                        value={item.value} 
                        color="bg-slate-500" 
                        onAdd={() => handleAdd(`Chutes Totais: ${item.label}`)} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Referee Section */}
          {analysis.referee && (
            <CollapsibleSection 
              title="Análise do Árbitro" 
              icon={<Scale className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="bg-muted/20 rounded-2xl p-4 border border-border/50">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="text-sm font-black text-foreground">{analysis.referee.name}</h4>
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{analysis.referee.style}</span>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase">Cartões</p>
                      <p className="text-sm font-black text-yellow-600">{analysis.referee.avgCards.toFixed(1)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase">Faltas</p>
                      <p className="text-sm font-black text-rose-600">{analysis.referee.avgFouls.toFixed(1)}</p>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed italic">
                  O árbitro {analysis.referee.name} é conhecido por ser {analysis.referee.style.toLowerCase()}, o que pode influenciar o mercado de cartões e faltas.
                </p>
              </div>
            </CollapsibleSection>
          )}

          {/* H2H Section */}
          {analysis.h2h && (
            <CollapsibleSection 
              title="Confronto Direto (H2H)" 
              icon={<Swords className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="space-y-6">
                <div className="grid grid-cols-4 gap-2">
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 text-center">
                    <p className="text-[8px] font-bold text-emerald-600 uppercase">Casa</p>
                    <p className="text-sm font-black text-emerald-700 dark:text-emerald-400">{analysis.h2h.stats.homeWins}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-900/20 text-center">
                    <p className="text-[8px] font-bold text-slate-600 uppercase">Empates</p>
                    <p className="text-sm font-black text-slate-700 dark:text-slate-400">{analysis.h2h.stats.draws}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 text-center">
                    <p className="text-[8px] font-bold text-rose-600 uppercase">Fora</p>
                    <p className="text-sm font-black text-rose-700 dark:text-rose-400">{analysis.h2h.stats.awayWins}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 text-center">
                    <p className="text-[8px] font-bold text-blue-600 uppercase">Média Gols</p>
                    <p className="text-sm font-black text-blue-700 dark:text-blue-400">{analysis.h2h.stats.avgGoals.toFixed(1)}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {analysis.h2h.lastMatches.map((match, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted/20 border border-border/30 text-[10px]">
                      <span className="text-muted-foreground font-medium">{match.date}</span>
                      <span className="font-black text-foreground">{match.match}</span>
                      <span className="bg-card px-2 py-0.5 rounded border border-border font-black">{match.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Double Chance & Handicap */}
          <CollapsibleSection 
            title="Mercados de Segurança" 
            icon={<ShieldCheck className="w-4 h-4" />}
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  <span>🛡️ Dupla Hipótese</span>
                </div>
                <div className="space-y-3">
                  <ProbabilityItem label="1X (Casa ou Empate)" value={analysis.probabilities.dc1X} color="bg-indigo-400" onAdd={() => handleAdd("1X")} />
                  <ProbabilityItem label="12 (Casa ou Fora)" value={analysis.probabilities.dc12} color="bg-indigo-500" onAdd={() => handleAdd("12")} />
                  <ProbabilityItem label="X2 (Empate ou Fora)" value={analysis.probabilities.dcX2} color="bg-indigo-600" onAdd={() => handleAdd("X2")} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Target className="w-4 h-4 text-rose-500" />
                  <span>🎯 Handicap Recomendado</span>
                </div>
                <div 
                  className="bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 rounded-xl p-4 flex flex-col justify-center h-[calc(100%-2rem)] relative group cursor-pointer hover:border-rose-300 transition-colors"
                  onClick={() => handleAdd(`Handicap ${analysis.handicap.line}`)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-rose-700 dark:text-rose-400 uppercase tracking-tight">Linha</span>
                    <Badge variant="outline" className="border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-400 font-bold">{analysis.handicap.line}</Badge>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-rose-600 dark:text-rose-400">
                      <span>Probabilidade</span>
                      <span className="font-bold">{analysis.handicap.probability <= 1 ? Math.round(analysis.handicap.probability * 100) : Math.round(analysis.handicap.probability)}%</span>
                    </div>
                    <Progress value={analysis.handicap.probability <= 1 ? analysis.handicap.probability * 100 : analysis.handicap.probability} className="flex-col gap-0">
                      <ProgressTrack className="h-1.5 w-full bg-rose-100 dark:bg-rose-900/30">
                        <ProgressIndicator className="h-full transition-all bg-rose-500" />
                      </ProgressTrack>
                    </Progress>
                  </div>
                  <div className="absolute top-2 right-2 h-6 w-6 flex items-center justify-center rounded-md bg-rose-100 dark:bg-rose-900/40 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="w-4 h-4 text-rose-600" />
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Best Opportunity */}
          <CollapsibleSection 
            title="Melhor Oportunidade" 
            icon={<Trophy className="w-4 h-4 text-amber-600" />}
            badge="🔥 Destaque"
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div 
              className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-xl p-4 flex items-start justify-between gap-3 group cursor-pointer hover:border-amber-300 transition-colors"
              onClick={() => handleAdd(analysis.bestOpportunity)}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/20 rounded-lg">
                  <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-tight">🔥 Sugestão de Entrada</p>
                  <p className="text-foreground font-semibold">{analysis.bestOpportunity}</p>
                </div>
              </div>
              <div className="h-8 w-8 flex items-center justify-center rounded-md bg-amber-100 dark:bg-amber-900/40 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CollapsibleSection>

          {/* Top Players Section */}
          {analysis.topPlayers && (
            <CollapsibleSection 
              title="Top Jogadores" 
              icon={<Users className="w-4 h-4" />}
              forceToggle={forceToggle}
              forceState={forceState}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                    <Users className="w-3 h-3" />
                    <span>Ataque</span>
                  </div>
                  <div className="space-y-2">
                    {analysis.topPlayers.attack.map((player, i) => (
                      <div 
                        key={i} 
                        className="bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 rounded-lg p-2 flex items-center justify-between group/player cursor-pointer hover:border-emerald-300 transition-colors"
                        onClick={() => handleAdd(`Jogador: ${player.name} (${player.stats})`)}
                      >
                        <div>
                          <p className="text-xs font-black text-emerald-900 dark:text-emerald-300">{player.name}</p>
                          <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">{player.stats}</p>
                        </div>
                        <Plus className="w-3.5 h-3.5 text-emerald-500 opacity-0 group-hover/player:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Defesa</span>
                  </div>
                  <div className="space-y-2">
                    {analysis.topPlayers.defense.map((player, i) => (
                      <div 
                        key={i} 
                        className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-lg p-2 flex items-center justify-between group/player cursor-pointer hover:border-blue-300 transition-colors"
                        onClick={() => handleAdd(`Jogador: ${player.name} (${player.stats})`)}
                      >
                        <div>
                          <p className="text-xs font-black text-blue-900 dark:text-blue-300">{player.name}</p>
                          <p className="text-[10px] text-blue-700 dark:text-blue-400 font-medium">{player.stats}</p>
                        </div>
                        <Plus className="w-3.5 h-3.5 text-blue-500 opacity-0 group-hover/player:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Tickets */}
          <CollapsibleSection 
            title="Bilhetes Prontos" 
            icon={<HistoryIcon className="w-4 h-4" />}
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  <TrendingUp className="w-3 h-3" />
                  <span>🧾 Bilhete Pronto (OVER)</span>
                </div>
                <div className="bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 rounded-lg p-3 space-y-2">
                  {analysis.ticketOver.map((item, i) => (
                    <div 
                      key={i} 
                      className="flex items-center justify-between group/ticket cursor-pointer hover:bg-emerald-100/50 transition-colors p-1 rounded"
                      onClick={() => handleAdd(item)}
                    >
                      <div className="flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                      <Plus className="w-3.5 h-3.5 text-emerald-600 opacity-0 group-hover/ticket:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider">
                  <TrendingDown className="w-3 h-3" />
                  <span>🧾 Bilhete Pronto (UNDER)</span>
                </div>
                <div className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-lg p-3 space-y-2">
                  {analysis.ticketUnder.map((item, i) => (
                    <div 
                      key={i} 
                      className="flex items-center justify-between group/ticket cursor-pointer hover:bg-blue-100/50 transition-colors p-1 rounded"
                      onClick={() => handleAdd(item)}
                    >
                      <div className="flex items-center gap-2 text-sm text-blue-800 dark:text-blue-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                      <Plus className="w-3.5 h-3.5 text-blue-600 opacity-0 group-hover/ticket:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Summary */}
          <CollapsibleSection 
            title="Resumo da Análise" 
            icon={<AlertCircle className="w-4 h-4" />}
            forceToggle={forceToggle}
            forceState={forceState}
          >
            <div className="space-y-2 p-4 bg-muted/20 rounded-2xl border border-border/50">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <AlertCircle className="w-3 h-3" />
                <span>📊 Insights da IA</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "{analysis.summary}"
              </p>
            </div>
          </CollapsibleSection>

          {/* Share Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 hover:text-emerald-800 dark:hover:text-emerald-300"
              onClick={shareOnWhatsApp}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/20 hover:text-blue-800 dark:hover:text-blue-300"
              onClick={shareOnTelegram}
            >
              <Send className="w-4 h-4 mr-2" />
              Telegram
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const TeamStatCard: React.FC<{ 
  team: { 
    name: string; 
    lastMatches: { 
      date: string; 
      match: string; 
      score: string; 
      result: string; 
      opponent: string; 
      corners?: number; 
      cards?: number;
      shots?: number;
      shotsOnTarget?: number;
    }[]; 
    stats: { 
      goalsScored: number; 
      goalsConceded: number; 
      avgScored: number; 
      avgConceded: number; 
      avgCorners?: number; 
      avgCards?: number;
      avgShots?: number;
      avgShotsOnTarget?: number;
    } 
  }; 
  type: string;
  sport?: string;
}> = ({ team, type }) => {
  return (
    <div className="bg-muted/30 border border-border/50 rounded-xl p-3 space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">
          {type}
        </span>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-1.5 text-emerald-600">
            <span className="text-[9px] font-bold uppercase">Média Pró:</span>
            <span className="text-xs font-black">{team.stats.avgScored.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-600">
            <span className="text-[9px] font-bold uppercase">Média Contra:</span>
            <span className="text-xs font-black">{team.stats.avgConceded.toFixed(2)}</span>
          </div>
          {team.stats.avgCorners !== undefined && (
            <div className="flex items-center gap-1.5 text-cyan-600">
              <span className="text-[9px] font-bold uppercase">Média Cantos:</span>
              <span className="text-xs font-black">{team.stats.avgCorners.toFixed(2)}</span>
            </div>
          )}
          {team.stats.avgCards !== undefined && (
            <div className="flex items-center gap-1.5 text-amber-600">
              <span className="text-[9px] font-bold uppercase">Média Cartões:</span>
              <span className="text-xs font-black">{team.stats.avgCards.toFixed(2)}</span>
            </div>
          )}
          {team.stats.avgShots !== undefined && (
            <div className="flex items-center gap-1.5 text-slate-600">
              <span className="text-[9px] font-bold uppercase">Média Chutes:</span>
              <span className="text-xs font-black">{team.stats.avgShots.toFixed(2)}</span>
            </div>
          )}
          {team.stats.avgShotsOnTarget !== undefined && (
            <div className="flex items-center gap-1.5 text-orange-600">
              <span className="text-[9px] font-bold uppercase">Média Chutes Gol:</span>
              <span className="text-xs font-black">{team.stats.avgShotsOnTarget.toFixed(2)}</span>
            </div>
          )}
        </div>
      </div>
      
      <p className="text-sm font-black text-foreground truncate border-l-2 border-blue-500 pl-2">{team.name}</p>
      
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
          <span>Últimos {team.lastMatches.length} Jogos</span>
          <span className="text-muted-foreground/60">Gols: {team.stats.goalsScored}/{team.stats.goalsConceded}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {team.lastMatches.map((game, i) => {
            const res = game.result.toUpperCase().trim();
            const isWin = res === "V" || res === "W";
            const isDraw = res === "E" || res === "X";
            
            return (
              <div key={i} className="group relative">
                <span 
                  className={cn(
                    "w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-black text-white shadow-sm cursor-help transition-transform hover:scale-110",
                    isWin ? "bg-emerald-500 shadow-emerald-100" : 
                    isDraw ? "bg-slate-400 shadow-slate-100" : 
                    "bg-rose-500 shadow-rose-100"
                  )}
                >
                  {res}
                </span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50">
                  <div className="bg-slate-900 text-white text-[10px] py-2 px-3 rounded-lg shadow-2xl whitespace-nowrap border border-slate-700">
                    <p className="text-slate-400 font-bold mb-1">{game.date}</p>
                    <p className="font-black text-white mb-1">{game.match}</p>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-white/10 px-1.5 py-0.5 rounded text-amber-400 font-black">Placar: {game.score}</span>
                        <span className={cn(
                          "px-1.5 py-0.5 rounded font-black",
                          isWin ? "text-emerald-400" : isDraw ? "text-slate-300" : "text-rose-400"
                        )}>
                          {isWin ? "VITÓRIA" : isDraw ? "EMPATE" : "DERROTA"}
                        </span>
                      </div>
                      {(game.corners !== undefined || game.cards !== undefined) && (
                        <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                          {game.corners !== undefined && (
                            <span className="text-cyan-400 font-bold">🚩 {game.corners}</span>
                          )}
                          {game.cards !== undefined && (
                            <span className="text-yellow-400 font-bold">🟨 {game.cards}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2 border-r border-b border-slate-700"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* New: Direct list of last matches with scores */}
        <div className="mt-4 space-y-1.5 border-t border-border/20 pt-3">
          {team.lastMatches.slice(0, 5).map((game, i) => {
            const res = game.result.toUpperCase().trim();
            const isWin = res === "V" || res === "W";
            const isDraw = res === "E" || res === "X";
            
            return (
              <div key={`match-list-${i}`} className="flex items-center justify-between text-[10px] py-1 px-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
                <div className="flex flex-col min-w-0 flex-1 mr-2">
                  <span className="text-muted-foreground/60 text-[8px] font-bold uppercase tracking-tighter">{game.date}</span>
                  <span className="font-black text-foreground truncate">{game.match}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="bg-card px-1.5 py-0.5 rounded border border-border/50 font-black text-foreground text-[10px] min-w-[32px] text-center">
                    {game.score}
                  </span>
                  <span className={cn(
                    "w-5 h-5 rounded flex items-center justify-center text-[9px] font-black text-white shadow-sm",
                    isWin ? "bg-emerald-500" : isDraw ? "bg-slate-400" : "bg-rose-500"
                  )}>
                    {res}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ProbabilityItem: React.FC<{ label: string; value: number; color: string; onAdd?: () => void }> = ({ label, value, color, onAdd }) => {
  // Normalize value: if the model returns 0.78 instead of 78, convert it.
  const normalizedValue = value <= 1 ? Math.round(value * 100) : Math.round(value);

  return (
    <div className="space-y-1.5 group/item relative">
      <div 
        className={cn(
          "flex justify-between text-xs font-medium text-muted-foreground transition-colors",
          onAdd && "cursor-pointer hover:text-foreground"
        )}
        onClick={onAdd}
      >
        <span>{label}</span>
        <div className="flex items-center gap-2">
          <span className="font-bold text-foreground">{normalizedValue}%</span>
          {onAdd && (
            <div className="h-5 w-5 flex items-center justify-center rounded-md bg-muted/50 sm:opacity-0 group-hover/item:opacity-100 transition-opacity">
              <Plus className="w-3 h-3 text-foreground" />
            </div>
          )}
        </div>
      </div>
      <Progress value={normalizedValue} className="flex-col gap-0">
        <ProgressTrack className="h-1.5 w-full bg-muted">
          <ProgressIndicator className={cn("h-full transition-all", color)} />
        </ProgressTrack>
      </Progress>
    </div>
  );
};
