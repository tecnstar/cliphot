import { useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

const VideoPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);

  const { title, videoUrl } = location.state || { title: "", videoUrl: "" };

  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      
      // Garante que o vídeo seja recarregado e comece a tocar
      video.load();
      
      // Tenta reproduzir com um pequeno atraso para garantir que a página esteja completamente carregada
      const playPromise = video.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Autoplay bloqueado, tentando novamente após interação:', error);
          // Se autoplay for bloqueado, aguarda interação do usuário
          const handleInteraction = () => {
            video.play().catch(() => {});
            document.removeEventListener('click', handleInteraction);
            document.removeEventListener('touchstart', handleInteraction);
          };
          
          document.addEventListener('click', handleInteraction);
          document.addEventListener('touchstart', handleInteraction);
        });
      }
    }
  }, [videoUrl]);

  const handleClose = () => {
    navigate("/");
  };

  const handleTestAnother = () => {
    navigate("/transformar");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in bg-black">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={handleClose} 
      />
      
      {/* Modal Container */}
      <div className="relative bg-gradient-to-b from-card/95 to-card/98 rounded-3xl shadow-glossy max-w-md w-full max-h-[90vh] overflow-auto animate-scale-in border border-primary/20 backdrop-blur-md">
        {/* Close Button */}
        <button 
          onClick={handleClose} 
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-smooth"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        
        <div className="flex flex-col p-6 space-y-4">
          {/* Title Section */}
          <div className="flex-shrink-0 pt-8">
            <h2 className="text-xl md:text-2xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
              {title}
            </h2>
          </div>
          
          {/* Video Section */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="aspect-[9/16] w-full max-w-[280px] max-h-[380px] rounded-2xl overflow-hidden shadow-glow">
              <video 
                ref={videoRef}
                src={videoUrl} 
                className="w-full h-full object-cover" 
                loop
                muted
                playsInline
                preload="auto"
                autoPlay
              />
            </div>
          </div>
          
          {/* Buttons Section */}
          <div className="flex-shrink-0 space-y-3 pt-2">
            {/* Main Action Button */}
            <button 
              onClick={handleTestAnother} 
              className="w-full py-3 px-6 rounded-full gradient-primary text-white font-bold text-base md:text-lg btn-glossy shadow-glow transition-smooth hover:scale-105 animate-pulse-glow"
            >
              Testar com outra pessoa
            </button>
            
            {/* Secondary Button */}
            <button 
              onClick={handleClose} 
              className="w-full py-3 px-6 rounded-full bg-white/10 text-white font-semibold text-base md:text-lg transition-smooth hover:bg-white/20 border-2 border-white/30 backdrop-blur-sm"
            >
              Fechar
            </button>
            
            {/* Info Text */}
            <p className="text-center text-xs md:text-sm text-white/70 pt-1">
              Efeitos demonstrativos apenas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;