import { useState } from "react";
import { Upload, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import OptionButton from "@/components/OptionButton";
import LoadingScreen from "@/components/LoadingScreen";

const Transformar = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const options = ["Gozada na cara", "Boquete", "Porno Completo", "Tirar a roupa"];
  
  const loadingMessages = [
    "Aplicando filtros...",
    "Processando rostos...",
    "Ajustando efeitos...",
    "Finalizando..."
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      
      // Cria uma URL de preview para a imagem
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    // Limpa o input file
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleGenerate = () => {
    if (selectedFile && selectedOption) {
      setIsLoading(true);
    }
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setShowModal(true);
  };

  const isButtonDisabled = !selectedFile || !selectedOption;

  return (
    <div className="min-h-screen gradient-bg">
      {isLoading && (
        <LoadingScreen 
          messages={loadingMessages}
          duration={10000}
          onComplete={handleLoadingComplete}
        />
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-card rounded-3xl shadow-glossy max-w-md w-full p-6 animate-scale-in border border-primary/20">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center text-white">
                Acessar a plataforma
              </h2>
              
              <div className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden">
                <video 
                  src="/src/assets/test-video.mp4" 
                  className="absolute inset-0 w-full h-full object-cover blur-xl" 
                  loop 
                  muted 
                  playsInline 
                  autoPlay 
                />
                <div className="absolute bottom-2 right-2 bg-primary text-white font-bold px-3 py-1 rounded-full shadow-glow">
                  +18
                </div>
              </div>
              
              <p className="text-center text-white/80">
                Estamos Quase lá!
                Para desbloquear esse efeito você precisa adquirir o link de acesso à plataforma 👇
              </p>
              
              <button
                onClick={() => window.open("https://app.pushinpay.com.br/service/pay/A0679F0D-C2F9-4EDE-B9E3-9893686625AF", "_blank")}
                className="w-full py-4 px-6 rounded-full gradient-primary text-white font-bold btn-glossy shadow-glow transition-smooth hover:scale-105 animate-pulse-glow"
              >
                Obter acesso 🔥
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
              Crie sua transformação personalizada!
            </h1>
            <p className="text-xl text-white/90 drop-shadow-md">
              Envie QUALQUER foto e veja o resultado 😎
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="file-upload"
                className="block w-full py-8 px-6 rounded-3xl bg-card border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-smooth hover:scale-102 shadow-glossy"
              >
                <div className="text-center space-y-3">
                  <Upload className="w-12 h-12 mx-auto text-primary" />
                  <div>
                    <p className="text-lg font-semibold">
                      {selectedFile ? selectedFile.name : "Escolha sua foto"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Clique para selecionar da galeria
                    </p>
                  </div>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                />
              </label>
            </div>

            {/* Miniatura da foto escolhida */}
            {previewUrl && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Foto escolhida:</h3>
                <div className="relative rounded-2xl overflow-hidden shadow-glossy bg-muted">
                  <img 
                    src={previewUrl} 
                    alt="Preview da foto escolhida"
                    className="w-full h-64 object-contain"
                  />
                  <button
                    onClick={handleRemoveFile}
                    className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-full transition-smooth"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-center text-white drop-shadow-md">
                Escolha um estilo:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {options.map((option) => (
                  <OptionButton
                    key={option}
                    label={option}
                    isSelected={selectedOption === option}
                    onClick={() => setSelectedOption(option)}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isButtonDisabled}
              className={`
                w-full py-5 px-6 rounded-full font-bold text-lg transition-smooth
                ${isButtonDisabled
                  ? 'bg-muted text-muted-foreground cursor-not-allowed'
                  : 'gradient-primary text-white btn-glossy shadow-glow hover:scale-105 animate-pulse-glow'
                }
              `}
            >
              GERAR VÍDEO 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transformar;