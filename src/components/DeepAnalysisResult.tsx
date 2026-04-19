import React from "react";
import { DeepAnalysis } from "@/lib/gemini";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { 
  ShieldAlert, 
  Target, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  Lightbulb,
  BarChart3,
  TrendingUp,
  ArrowRight,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DeepAnalysisResultProps {
  analysis: DeepAnalysis;
  onAddToTicket?: (selection: string) => void;
}

export const DeepAnalysisResult: React.FC<DeepAnalysisResultProps> = ({ analysis, onAddToTicket }) => {
  const handleAdd = (selection: string) => {
    if (onAddToTicket) {
      onAddToTicket(selection);
    }
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "FORTE": return "bg-emerald-500 text-white";
      case "MODERADO": return "bg-amber-500 text-white";
      case "ARRISCADO": return "bg-rose-500 text-white";
      default: return "bg-slate-500 text-white";
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "baixo": return "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20";
      case "médio": return "text-amber-500 bg-amber-50 dark:bg-amber-900/20";
      case "alto": return "text-rose-500 bg-rose-50 dark:bg-rose-900/20";
      default: return "text-muted-foreground bg-muted/50";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      {/* Header Summary */}
      <Card className="border-border shadow-xl overflow-hidden bg-card transition-colors duration-300">
        <CardHeader className="bg-slate-950 text-white py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-black tracking-tight">ANÁLISE PROFUNDA</CardTitle>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">BetAnalyzer Pro v2.0</p>
              </div>
            </div>
            <Badge className={cn("px-4 py-1.5 text-sm font-black rounded-full", getVerdictColor(analysis.ticketVerdict))}>
              VEREDITO: {analysis.ticketVerdict}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatBox label="Probabilidade Geral" value={`${analysis.overallProbability}%`} icon={<TrendingUp className="w-4 h-4" />} color="text-emerald-600 dark:text-emerald-400" />
            <StatBox label="Score de Risco" value={analysis.riskScore} icon={<ShieldAlert className="w-4 h-4" />} color="text-rose-600 dark:text-rose-400" />
            <StatBox label="Valor Esperado (EV)" value={analysis.expectedValue} icon={<Target className="w-4 h-4" />} color="text-blue-600 dark:text-blue-400" />
          </div>

          <div className="bg-muted/50 rounded-2xl p-4 border border-border/50">
            <p className="text-sm text-foreground leading-relaxed font-medium italic">
              "{analysis.overallSummary}"
            </p>
          </div>

          {/* Top Players Section */}
          {analysis.topPlayers && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  <span>Top Jogadores Ataque</span>
                </div>
                <div className="space-y-2">
                  {analysis.topPlayers.attack.map((player, i) => (
                    <div key={i} className="bg-card border border-emerald-100 dark:border-emerald-900/30 rounded-lg p-2 shadow-sm">
                      <p className="text-xs font-black text-emerald-900 dark:text-emerald-300">{player.name}</p>
                      <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">{player.stats}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest">
                  <ShieldAlert className="w-3 h-3" />
                  <span>Top Jogadores Defesa</span>
                </div>
                <div className="space-y-2">
                  {analysis.topPlayers.defense.map((player, i) => (
                    <div key={i} className="bg-card border border-blue-100 dark:border-blue-900/30 rounded-lg p-2 shadow-sm">
                      <p className="text-xs font-black text-blue-900 dark:text-blue-300">{player.name}</p>
                      <p className="text-[10px] text-blue-700 dark:text-blue-400 font-medium">{player.stats}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bets List */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] pl-1">Seleções do Bilhete</h3>
        {analysis.bets.map((bet, index) => (
          <Card key={index} className="border-slate-200 hover:border-blue-200 transition-colors shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div 
                  className="md:w-1/3 bg-slate-50/50 dark:bg-muted/20 p-4 border-b md:border-b-0 md:border-r border-slate-100 dark:border-border relative group cursor-pointer hover:bg-slate-100/50 transition-colors"
                  onClick={() => handleAdd(`${bet.match}: ${bet.selection}`)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase">Partida</span>
                    <Badge variant="secondary" className={cn("text-[10px] font-bold uppercase", getRiskLevelColor(bet.riskLevel))}>
                      Risco {bet.riskLevel}
                    </Badge>
                  </div>
                  <h4 className="font-black text-foreground mb-1">{bet.match}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded">{bet.selection}</span>
                    {bet.odds && <span className="text-xs font-bold text-muted-foreground">@ {bet.odds}</span>}
                  </div>
                  <div className="absolute top-2 right-2 h-6 w-6 flex items-center justify-center rounded-md bg-blue-50 dark:bg-blue-900/40 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="md:w-2/3 p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-bold text-slate-500 uppercase">Análise Técnica</span>
                    </div>
                    <span className="text-xs font-black text-slate-900">Confiança: {bet.confidenceLevel}%</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{bet.analysis}</p>
                  
                  {bet.alternativeSuggestion && (
                    <div className="mt-3 bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-emerald-700 mb-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-xs font-black uppercase tracking-tight">Sugestão Otimizada</span>
                        </div>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-6 w-6 text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
                          onClick={() => handleAdd(`${bet.match}: ${bet.alternativeSuggestion}`)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-sm font-bold text-emerald-800 mb-1">{bet.alternativeSuggestion}</p>
                      <p className="text-xs text-emerald-600 italic">{bet.justification}</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Analysis & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border shadow-md bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-black text-foreground uppercase tracking-wider flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-500" />
              Análise Profunda (Cruzamento de Dados)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {analysis.detailedAnalysis}
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border shadow-md bg-blue-50/30 dark:bg-blue-900/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black text-foreground uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Insights Ocultos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.hiddenInsights.map((insight, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-rose-100 dark:border-rose-900/30 shadow-md bg-rose-50/30 dark:bg-rose-900/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black text-rose-900 dark:text-rose-400 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                Alertas Inteligentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.alerts.map((alert, i) => (
                  <li key={i} className="flex gap-2 text-sm text-rose-800 dark:text-rose-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                    <span>{alert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Optimized Ticket */}
      <Card className="border-emerald-200 dark:border-emerald-900/30 shadow-lg bg-emerald-50/20 dark:bg-emerald-900/10">
        <CardHeader>
          <CardTitle className="text-sm font-black text-emerald-900 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Bilhete Otimizado (Sugestão Final)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysis.optimizedTicket.map((item, i) => (
              <div 
                key={i} 
                className="bg-card border border-emerald-100 dark:border-emerald-900/30 rounded-lg p-3 flex items-center justify-between gap-3 shadow-sm group cursor-pointer hover:border-emerald-300 transition-colors"
                onClick={() => handleAdd(item)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                    {i + 1}
                  </div>
                  <span className="text-sm font-bold text-foreground">{item}</span>
                </div>
                <div className="h-6 w-6 flex items-center justify-center rounded-md bg-emerald-50 dark:bg-emerald-900/30 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                  <Plus className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
          
          <Separator className="bg-emerald-100 dark:bg-emerald-900/30" />
          
          <div className="space-y-2">
            <h4 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Recomendações Práticas</h4>
            <ul className="space-y-1">
              {analysis.actionableAdvice.map((advice, i) => (
                <li key={i} className="text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-emerald-400" />
                  {advice}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const StatBox: React.FC<{ label: string; value: string; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
  <div className="bg-muted/30 border border-border/50 rounded-2xl p-4 flex flex-col items-center text-center transition-transform hover:scale-105">
    <div className={cn("p-2 rounded-xl bg-card shadow-sm mb-2", color)}>
      {icon}
    </div>
    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
    <p className={cn("text-lg font-black", color)}>{value}</p>
  </div>
);
