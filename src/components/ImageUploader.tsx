import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Image as ImageIcon, Upload, X, Loader2, BarChart3, Video } from "lucide-react";

interface ImageUploaderProps {
  onImageUpload: (media: { data: string, mimeType: string }[]) => void;
  isLoading: boolean;
  previews: string[];
  setPreviews: (previews: string[]) => void;
  hasResults?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, isLoading, previews, setPreviews, hasResults = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newPreviews: string[] = [...previews];
      
      let processed = 0;
      files.forEach(file => {
        if (newPreviews.length >= 3) return;
        
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          newPreviews.push(base64String);
          
          processed++;
          if (processed === files.length || newPreviews.length === 3) {
            setPreviews(newPreviews);
          }
        };
        reader.readAsDataURL(file as File);
      });
    }
  };

  const clearImage = (index: number) => {
    const newPreviews = [...previews];
    newPreviews.splice(index, 1);
    setPreviews(newPreviews);
  };

  const clearAll = () => {
    setPreviews([]);
  };

  const handleAnalyze = () => {
    if (previews.length > 0) {
      const media = previews.map(p => {
        const [mimeInfo, base64Data] = p.split(",");
        const mimeType = mimeInfo.match(/:(.*?);/)?.[1] || "image/png";
        return { data: base64Data, mimeType };
      });
      onImageUpload(media);
    }
  };

  const isVideo = (preview: string) => {
    return preview.startsWith("data:video/");
  };

  return (
    <Card className="border-border shadow-md bg-card">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground uppercase tracking-wider">
          <ImageIcon className="w-4 h-4 text-emerald-500" />
          Análise de Mídia
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 p-4 pt-0">
        <div className="flex flex-col gap-4">
          {previews.map((preview, index) => (
            <div key={index} className="relative aspect-video rounded-lg overflow-hidden border border-emerald-200 dark:border-emerald-900/30 shadow-sm bg-muted/30">
              {isVideo(preview) ? (
                <video src={preview} className="w-full h-full object-cover" />
              ) : (
                <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
              )}
              {!isLoading && (
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6 rounded-full shadow-lg z-10"
                  onClick={() => clearImage(index)}
                >
                  <X className="w-3 h-3" />
                </Button>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] py-1 px-2 font-bold uppercase z-10">
                {isVideo(preview) ? "Vídeo de Estatísticas" : (index === 0 ? "Time Casa" : index === 1 ? "Time Fora" : "Confronto Direto")}
              </div>
              {isVideo(preview) && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
                  <Video className="w-8 h-8 text-white opacity-70" />
                </div>
              )}
            </div>
          ))}
          
          {previews.length < 3 && (
            <div 
              className={`
                relative border-2 border-dashed rounded-xl aspect-video flex flex-col items-center justify-center transition-all duration-300
                border-border hover:border-muted-foreground/30 bg-muted/20
                ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
              `}
              onClick={() => !isLoading && fileInputRef.current?.click()}
            >
              <div className="flex gap-2 mb-2">
                <Upload className="w-6 h-6 text-muted-foreground" />
                <Video className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider text-center px-2">
                {previews.length === 0 ? "Adicionar Print ou Vídeo" : "Adicionar Mais Mídia"}
              </p>
            </div>
          )}
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*,video/*"
          multiple
          className="hidden"
          disabled={isLoading}
        />

        {previews.length > 0 && !isLoading && !hasResults && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full text-[10px] font-bold uppercase text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 mb-1"
            onClick={clearAll}
          >
            <X className="w-3 h-3 mr-1" />
            Limpar Tudo
          </Button>
        )}

        {previews.length > 0 && !hasResults && (
          <Button 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-widest py-6 rounded-xl shadow-lg shadow-emerald-100 dark:shadow-none"
            onClick={handleAnalyze}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analisando Mídia...
              </>
            ) : (
              <>
                <BarChart3 className="w-5 h-5 mr-2" />
                Analisar {previews.length} Arquivo(s)
              </>
            )}
          </Button>
        )}

        <div className="text-center">
          <p className="text-[10px] text-muted-foreground font-medium">
            Dica: Envie prints ou vídeos de scroll para uma análise completa.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
