import { useState } from "react";
import { Bell, LogOut } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import UploadPhotoStep from "@/components/video-steps/UploadPhotoStep";
import BodyStep from "@/components/video-steps/BodyStep";
import SkinStep from "@/components/video-steps/SkinStep";
import HairStep from "@/components/video-steps/HairStep";
import PositionStep from "@/components/video-steps/PositionStep";
import SummaryStep from "@/components/video-steps/SummaryStep";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface VideoFormData {
  photo: File | null;
  body: string;
  skin: string;
  hairColor: string;
  hairType: string;
  hairLength: string;
  position: string;
}

const GenerateVideo = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<VideoFormData>({
    photo: null,
    body: "",
    skin: "",
    hairColor: "",
    hairType: "",
    hairLength: "",
    position: "",
  });
  const { logout, userEmail } = useAuth();

  const steps = [
    { number: 1, label: "Foto" },
    { number: 2, label: "Corpo" },
    { number: 3, label: "Pele" },
    { number: 4, label: "Cabelo" },
    { number: 5, label: "Posição" },
    { number: 6, label: "Gerar" },
  ];

  const updateFormData = (data: Partial<VideoFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <UploadPhotoStep formData={formData} updateFormData={updateFormData} onNext={nextStep} />;
      case 2:
        return <BodyStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case 3:
        return <SkinStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case 4:
        return <HairStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case 5:
        return <PositionStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case 6:
        return <SummaryStep formData={formData} onPrev={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Top header */}
          <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
            <SidebarTrigger />
            
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-smooth">
                <Bell className="w-5 h-5" />
              </button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold hover:opacity-80 transition-smooth cursor-pointer">
                    {userEmail?.charAt(0).toUpperCase() || "U"}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                    {userEmail}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 p-8 gradient-bg">
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Title */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-foreground">
                  Faça upload de uma foto, escolha as características da sua modelo e gere o vídeo automaticamente
                </h1>
              </div>

              {/* Stepper */}
              <div className="flex items-center justify-between max-w-3xl mx-auto">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-smooth ${
                          currentStep === step.number
                            ? "gradient-primary text-white shadow-glow"
                            : currentStep > step.number
                            ? "bg-primary/30 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {step.number}
                      </div>
                      <span className="text-sm mt-2 text-foreground">{step.label}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-16 h-0.5 mb-6 transition-smooth ${
                          currentStep > step.number ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step content */}
              <div className="animate-fade-in">
                {renderStep()}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default GenerateVideo;
