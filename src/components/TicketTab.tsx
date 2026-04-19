import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, Send, Ticket, CheckCircle2, XCircle, Clock, Search } from "lucide-react";
import { toast } from "sonner";
import { verifyTicketResult, VerificationResult } from "../lib/gemini";

interface TicketTabProps {
  selections: string[];
  onRemove: (index: number) => void;
  onClear: () => void;
}

export function TicketTab({ selections, onRemove, onClear }: TicketTabProps) {
  const [verifierText, setVerifierText] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

  const handleShareWhatsApp = () => {
    if (selections.length === 0) return;
    const text = `🎫 *MEU BILHETE - FUTSTATIS AI*\n\n${selections.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n🚀 _Gerado por FutStatis AI_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleShareTelegram = () => {
    if (selections.length === 0) return;
    const text = `🎫 **MEU BILHETE - FUTSTATIS AI**\n\n${selections.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n🚀 _Gerado por FutStatis AI_`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent("https://futstatis.ai")}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleVerify = async () => {
    if (!verifierText.trim()) {
      toast.error("Insira o texto do bilhete para verificar.");
      return;
    }

    setIsVerifying(true);
    try {
      const result = await verifyTicketResult(verifierText);
      setVerificationResult(result);
      toast.success("Verificação concluída!");
    } catch (error) {
      toast.error("Erro ao verificar bilhete.");
      console.error(error);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-border shadow-md bg-card">
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Ticket className="w-5 h-5 text-blue-500" />
            Meu Bilhete
          </CardTitle>
          {selections.length > 0 && (
            <Button variant="ghost" size="sm" onClick={onClear} className="text-xs text-muted-foreground hover:text-red-500">
              Limpar
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {selections.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-border rounded-xl">
              <Ticket className="w-10 h-10 text-muted-foreground/20 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Seu bilhete está vazio.<br/>Adicione seleções clicando no botão "+" nas análises.</p>
            </div>
          ) : (
            <>
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-2">
                  {selections.map((selection, index) => (
                    <div 
                      key={`${selection}-${index}`}
                      className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border group"
                    >
                      <span className="text-sm font-medium text-foreground">{selection}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => onRemove(index)}
                        className="h-8 w-8 text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button 
                  onClick={handleShareWhatsApp}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider"
                >
                  <Send className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button 
                  onClick={handleShareTelegram}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Telegram
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card className="border-border shadow-md bg-card overflow-hidden">
        <div className="bg-blue-600 px-4 py-2">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Search className="w-4 h-4" />
            Verificador de Resultados
          </h3>
        </div>
        <CardContent className="p-4 space-y-4">
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Cole abaixo o texto do bilhete enviado para WhatsApp/Telegram para verificar os resultados automaticamente.
          </p>
          <Textarea 
            placeholder="Cole o texto do bilhete aqui..."
            className="min-h-[120px] bg-muted/20 border-border focus:ring-blue-500"
            value={verifierText}
            onChange={(e) => setVerifierText(e.target.value)}
          />
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-widest"
            onClick={handleVerify}
            disabled={isVerifying}
          >
            {isVerifying ? "Verificando..." : "Verificar Resultado"}
          </Button>

          {verificationResult && (
            <div 
              className={`p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 ${
                verificationResult.status === "GREEN" ? "bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/20" :
                verificationResult.status === "RED" ? "bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/20" :
                "bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/20"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
                  verificationResult.status === "GREEN" ? "text-emerald-700 dark:text-emerald-400" :
                  verificationResult.status === "RED" ? "text-red-700 dark:text-red-400" :
                  "text-amber-700 dark:text-amber-400"
                }`}>
                  {verificationResult.status === "GREEN" ? <CheckCircle2 className="w-4 h-4" /> :
                   verificationResult.status === "RED" ? <XCircle className="w-4 h-4" /> :
                   <Clock className="w-4 h-4" />}
                  Status: {verificationResult.status}
                </span>
              </div>
              <p className="text-xs font-medium text-foreground mb-3">{verificationResult.summary}</p>
              <div className="space-y-2">
                {verificationResult.details.map((detail, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px] border-t border-black/5 dark:border-white/5 pt-2">
                    {detail.isCorrect === true ? <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5" /> :
                     detail.isCorrect === false ? <XCircle className="w-3 h-3 text-red-500 mt-0.5" /> :
                     <Clock className="w-3 h-3 text-amber-500 mt-0.5" />}
                    <div>
                      <span className="font-bold text-foreground">{detail.selection}</span>
                      <span className="text-muted-foreground ml-1">- {detail.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
