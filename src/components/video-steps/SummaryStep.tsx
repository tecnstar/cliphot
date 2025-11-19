import { Button } from "@/components/ui/button";
import { VideoFormData } from "@/pages/GenerateVideo";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import { useNavigate } from "react-router-dom";

interface SummaryStepProps {
  formData: VideoFormData;
  onPrev: () => void;
}

const SummaryStep = ({ formData, onPrev }: SummaryStepProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = () => {
    setIsLoading(true);
    toast.success("Iniciando geração do vídeo!");
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
    navigate("/dashboard/galeria-privada");
  };

  if (isLoading) {
    return (
      <LoadingScreen
        messages={[
          "Processando vídeo...",
          "Analisando características...",
          "Gerando modelo 3D...",
          "Renderizando vídeo...",
          "Finalizando..."
        ]}
        duration={5000}
        onComplete={handleLoadingComplete}
      />
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-card/50 backdrop-blur-sm border-2 border-border rounded-3xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Resumo das Escolhas</h2>

        <div className="space-y-4 mb-8">
          <Card className="bg-card/30 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Foto</h3>
                  <p className="text-muted-foreground">
                    {formData.photo ? formData.photo.name : "Nenhuma foto selecionada"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Tipo de Corpo</h3>
                  <p className="text-muted-foreground">{formData.body || "Não selecionado"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Tom de Pele</h3>
                  <p className="text-muted-foreground">{formData.skin || "Não selecionado"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Cabelo</h3>
                  <p className="text-muted-foreground">
                    Cor: {formData.hairColor || "Não selecionado"} • 
                    Tipo: {formData.hairType || "Não selecionado"} • 
                    Tamanho: {formData.hairLength || "Não selecionado"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Posição</h3>
                  <p className="text-muted-foreground">{formData.position || "Não selecionado"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-between gap-4">
          <Button
            onClick={onPrev}
            variant="outline"
            className="px-8 py-6 text-lg font-semibold rounded-xl"
          >
            Voltar
          </Button>
          <Button
            onClick={handleGenerate}
            className="gradient-primary text-white px-12 py-6 text-xl font-bold rounded-xl hover:scale-105 transition-smooth shadow-glow animate-pulse-glow"
          >
            Gerar Vídeo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SummaryStep;
