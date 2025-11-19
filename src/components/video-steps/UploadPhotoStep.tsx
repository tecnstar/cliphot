import { useState } from "react";
import { Upload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoFormData } from "@/pages/GenerateVideo";
import { toast } from "sonner";

interface UploadPhotoStepProps {
  formData: VideoFormData;
  updateFormData: (data: Partial<VideoFormData>) => void;
  onNext: () => void;
}

const UploadPhotoStep = ({ formData, updateFormData, onNext }: UploadPhotoStepProps) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateFormData({ photo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      toast.success("Foto carregada com sucesso!");
    }
  };

  const handleNext = () => {
    if (!formData.photo) {
      toast.error("Por favor, faça upload de uma foto antes de continuar");
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-card/50 backdrop-blur-sm border-2 border-border rounded-3xl p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Foto da Face</h2>
        </div>

        <div className="border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center bg-card/30">
          {preview ? (
            <div className="space-y-4">
              <img src={preview} alt="Preview" className="max-w-xs mx-auto rounded-lg" />
              <label className="cursor-pointer">
                <input
                  type="file"
                  className="hidden"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                />
                <Button variant="outline" className="mt-4" asChild>
                  <span>Alterar Foto</span>
                </Button>
              </label>
            </div>
          ) : (
            <label className="cursor-pointer block">
              <input
                type="file"
                className="hidden"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleFileChange}
              />
              <div className="space-y-4">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                  <Upload className="w-12 h-12 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-foreground mb-2">
                    Clique para fazer upload
                  </p>
                  <p className="text-muted-foreground">ou arraste e solte sua foto aqui</p>
                </div>
                <div className="flex gap-2 justify-center">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">PNG</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">JPG</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">JPEG</span>
                </div>
              </div>
            </label>
          )}
        </div>

        <div className="mt-8 flex justify-end">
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

export default UploadPhotoStep;
