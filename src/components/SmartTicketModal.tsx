import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SmartTicket } from "../lib/gemini";
import { Zap, Send, Ticket, TrendingUp, Calculator, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SmartTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: SmartTicket | null;
  onAddToTicket: (selections: string[]) => void;
}

export function SmartTicketModal({ isOpen, onClose, ticket, onAddToTicket }: SmartTicketModalProps) {
  if (!ticket) return null;

  const handleAddToMainTicket = () => {
    const selections = ticket.selections.map(s => `${s.match}: ${s.market}`);
    onAddToTicket(selections);
    onClose();
  };

  const handleShareWhatsApp = () => {
    const text = `🔥 *BILHETE INTELIGENTE - FUTSTATIS AI*\n\n${ticket.selections.map((s, i) => `${i + 1}. ${s.match}: ${s.market} (@${s.odds})`).join("\n")}\n\n💰 *Odd Total:* ${ticket.totalOdds}\n🎯 *Confiança:* ${ticket.confidence}\n\n🚀 _Gerado por FutStatis AI_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleShareTelegram = () => {
    const text = `🔥 **BILHETE INTELIGENTE - FUTSTATIS AI**\n\n${ticket.selections.map((s, i) => `${i + 1}. ${s.match}: ${s.market} (@${s.odds})`).join("\n")}\n\n💰 **Odd Total:** ${ticket.totalOdds}\n🎯 **Confiança:** ${ticket.confidence}\n\n🚀 _Gerado por FutStatis AI_`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent("https://futstatis.ai")}&text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-hidden">
        <div className="bg-blue-600 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
            <TrendingUp className="w-32 h-32" />
          </div>
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-white/20 text-white border-none text-[10px] font-black uppercase tracking-widest">
                IA Preditiva Ativa
              </Badge>
              <Badge className="bg-emerald-500 text-white border-none text-[10px] font-black uppercase tracking-widest">
                Alta Assertividade
              </Badge>
            </div>
            <DialogTitle className="text-2xl font-black tracking-tighter flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              {ticket.title}
            </DialogTitle>
            <DialogDescription className="text-blue-100 font-medium">
              Múltipla gerada com base em cálculos matemáticos precisos e tendências estatísticas.
            </DialogDescription>
          </DialogHeader>
        </div>

        <ScrollArea className="max-h-[60vh]">
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {ticket.selections.map((selection, index) => (
                <div key={index} className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Seleção {index + 1}</p>
                      <h4 className="text-sm font-bold text-foreground">{selection.match}</h4>
                    </div>
                    <Badge variant="outline" className="font-bold text-blue-600 border-blue-200">
                      @{selection.odds}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 border-none text-[10px] font-bold">
                      {selection.market}
                    </Badge>
                    <span className="text-[10px] font-bold text-muted-foreground">{selection.probability}% Probabilidade</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed italic">
                    "{selection.justification}"
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 space-y-3">
              <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                <Calculator className="w-4 h-4" />
                <h4 className="text-xs font-black uppercase tracking-widest">Análise Matemática</h4>
              </div>
              <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed font-medium">
                {ticket.mathematicalAnalysis}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-blue-200 dark:border-blue-900/30">
                <div className="text-center">
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase">Odd Total</p>
                  <p className="text-xl font-black text-blue-700 dark:text-blue-300">{ticket.totalOdds}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase">Confiança</p>
                  <p className="text-xl font-black text-blue-700 dark:text-blue-300">{ticket.confidence}</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 bg-muted/20 border-t border-border flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={handleAddToMainTicket}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-widest"
          >
            <Ticket className="w-4 h-4 mr-2" />
            Enviar para Bilhete
          </Button>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handleShareWhatsApp}
              className="border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
            >
              <Send className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              onClick={handleShareTelegram}
              className="border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/20"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
