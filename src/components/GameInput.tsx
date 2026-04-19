import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, List, Loader2 } from "lucide-react";

interface GameInputProps {
  onAnalyze: (input: string) => void;
  isLoading: boolean;
}

export const GameInput: React.FC<GameInputProps> = ({ onAnalyze, isLoading }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAnalyze(input);
    }
  };

  return (
    <Card className="border-border shadow-md bg-card">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider">
          <Search className="w-4 h-4 text-blue-500" />
          Análise Texto
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="Ex: Flamengo vs Palmeiras&#10;Corinthians vs São Paulo&#10;Nadal vs Alcaraz..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[120px] border-border focus:ring-blue-500 resize-none p-4 bg-background text-foreground"
              disabled={isLoading}
            />
            <List className="absolute right-3 bottom-3 w-5 h-5 text-muted-foreground pointer-events-none" />
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-lg shadow-blue-100 dark:shadow-none"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analisando...
              </>
            ) : (
              "Iniciar Análise Estratégica"
            )}
          </Button>
          <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">
            💡 Dica: Você pode enviar vários jogos, um por linha.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};
