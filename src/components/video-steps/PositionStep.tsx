import { Button } from "@/components/ui/button";
import { VideoFormData } from "@/pages/GenerateVideo";
import OptionButton from "@/components/OptionButton";
import { toast } from "sonner";

interface PositionStepProps {
  formData: VideoFormData;
  updateFormData: (data: Partial<VideoFormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const PositionStep = ({ formData, updateFormData, onNext, onPrev }: PositionStepProps) => {
  const positionOptions = ["Frontal", "Selfie", "Linear", "Central"];

  const handleNext = () => {
    if (!formData.position) {
      toast.error("Por favor, selecione uma posição");
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-card/50 backdrop-blur-sm border-2 border-border rounded-3xl p-8">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Escolha a Posição</h2>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {positionOptions.map((option) => (
            <OptionButton
              key={option}
              label={option}
              isSelected={formData.position === option}
              onClick={() => updateFormData({ position: option })}
            />
          ))}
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

export default PositionStep;
