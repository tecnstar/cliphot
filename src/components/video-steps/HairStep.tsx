import { Button } from "@/components/ui/button";
import { VideoFormData } from "@/pages/GenerateVideo";
import OptionButton from "@/components/OptionButton";
import { toast } from "sonner";

interface HairStepProps {
  formData: VideoFormData;
  updateFormData: (data: Partial<VideoFormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const HairStep = ({ formData, updateFormData, onNext, onPrev }: HairStepProps) => {
  const hairColors = ["Preto", "Loiro", "Ruivo", "Castanho"];
  const hairTypes = ["Liso", "Cacheado", "Ondulado", "Crespo", "Dread"];
  const hairLengths = ["Curto", "Médio", "Longo"];

  const handleNext = () => {
    if (!formData.hairColor || !formData.hairType || !formData.hairLength) {
      toast.error("Por favor, selecione todas as características do cabelo");
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-card/50 backdrop-blur-sm border-2 border-border rounded-3xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Escolha as Características do Cabelo</h2>

        <div className="space-y-8">
          {/* Hair Color */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Cor do Cabelo</h3>
            <div className="grid grid-cols-4 gap-3">
              {hairColors.map((option) => (
                <OptionButton
                  key={option}
                  label={option}
                  isSelected={formData.hairColor === option}
                  onClick={() => updateFormData({ hairColor: option })}
                />
              ))}
            </div>
          </div>

          {/* Hair Type */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Tipo do Cabelo</h3>
            <div className="grid grid-cols-5 gap-3">
              {hairTypes.map((option) => (
                <OptionButton
                  key={option}
                  label={option}
                  isSelected={formData.hairType === option}
                  onClick={() => updateFormData({ hairType: option })}
                />
              ))}
            </div>
          </div>

          {/* Hair Length */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Tamanho do Cabelo</h3>
            <div className="grid grid-cols-3 gap-3">
              {hairLengths.map((option) => (
                <OptionButton
                  key={option}
                  label={option}
                  isSelected={formData.hairLength === option}
                  onClick={() => updateFormData({ hairLength: option })}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4 mt-8">
          <Button
            onClick={onPrev}
            variant="outline"
            className="px-8 py-6 text-lg font-semibold rounded-xl"
          >
            Voltar
          </Button>
          <Button
            onClick={handleNext}
            className="gradient-primary text-white px-8 py-6 text-lg font-semibold rounded-xl hover:scale-105 transition-smooth"
          >
            Próximo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HairStep;
