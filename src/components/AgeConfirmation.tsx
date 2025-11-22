import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";

interface AgeConfirmationProps {
  onConfirm: () => void;
}

const AgeConfirmation = ({ onConfirm }: AgeConfirmationProps) => {
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já confirmou a idade no localStorage
    const confirmed = localStorage.getItem('ageConfirmed');
    if (confirmed === 'true') {
      setIsConfirmed(true);
      onConfirm();
    }
  }, [onConfirm]);

  const handleConfirm = () => {
    localStorage.setItem('ageConfirmed', 'true');
    setIsConfirmed(true);
    onConfirm();
  };

  if (isConfirmed) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
      />
      
      {/* Modal Container */}
      <div className="relative bg-gradient-to-b from-card/95 to-card/98 rounded-3xl shadow-glossy max-w-md w-full p-8 animate-scale-in border border-primary/20 backdrop-blur-md">
        <div className="text-center space-y-6">
          {/* Warning Icon */}
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 rounded-full bg-red-500/20 animate-pulse" />
            <div className="relative w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-red-500" />
            </div>
          </div>
          
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Confirmação de Idade
          </h2>
          
          {/* Warning Message */}
          <div className="space-y-3">
            <p className="text-lg text-white/90">
              Este conteúdo é destinado exclusivamente para maiores de 18 anos.
            </p>
            <p className="text-sm text-white/70">
              Ao continuar, você confirma ter mais de 18 anos e está ciente do conteúdo adulto.
            </p>
          </div>
          
          {/* Buttons */}
          <div className="space-y-3 pt-4">
            <button
              onClick={handleConfirm}
              className="w-full py-4 px-6 rounded-full gradient-primary text-white font-bold btn-glossy shadow-glow transition-smooth hover:scale-105 animate-pulse-glow"
            >
              Sim, tenho mais de 18 anos
            </button>
            
            <button
              onClick={() => {
                localStorage.removeItem('ageConfirmed'); // Remove a confirmação para reaparecer quando voltar
                window.location.href = "https://google.com";
              }}
              className="w-full py-4 px-6 rounded-full bg-white/10 text-white font-semibold transition-smooth hover:bg-white/20 border-2 border-white/30 backdrop-blur-sm"
            >
              Sair
            </button>
          </div>
          
          {/* Legal Notice */}
          <p className="text-xs text-white/50 pt-2">
            Ao confirmar, você concorda com nossos termos de uso e política de privacidade.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgeConfirmation;