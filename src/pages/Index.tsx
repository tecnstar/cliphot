import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VideoBlock from "@/components/VideoBlock";
import LoadingScreen from "@/components/LoadingScreen";
import AgeConfirmation from "@/components/AgeConfirmation";
import img1 from "@/assets/img1.jpeg";
import img2 from "@/assets/img2.jpeg";
import img3 from "@/assets/img3.jpeg";
import vid1 from "@/assets/vid1.mp4";
import vid2 from "@/assets/vid2.mp4";
import vid3 from "@/assets/vid3.mp4";

const Index = () => {
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const videos = [
    {
      title: "Famosinha do TikTok 😈",
      blockVideoUrl: img1,
      modalVideoUrl: vid1
    },
    {
      title: "Gatinha do Instagram 😍", 
      blockVideoUrl: img2,
      modalVideoUrl: vid2
    },
    {
      title: "Vizinha Santinha 😇",
      blockVideoUrl: img3,
      modalVideoUrl: vid3
    }
  ];
  
  const handleVideoClick = (index: number) => {
    setSelectedVideo(index);
    setIsLoading(true);
  };
  
  const handleLoadingComplete = () => {
    setIsLoading(false);
    setShowModal(true);
  };
  
  const handleTestAnother = () => {
    navigate("/transformar");
  };
  
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };

  const handleAgeConfirm = () => {
    // A confirmação agora é gerenciada pelo localStorage no componente AgeConfirmation
    // Não precisamos fazer nada aqui além de permitir que o componente desapareça
  };

  return (
    <div className="min-h-screen gradient-bg">
      {isLoading && <LoadingScreen messages={["Gerando vídeo, aplicando efeitos..."]} duration={3000} onComplete={handleLoadingComplete} />}

      {showModal && selectedVideo !== null && <VideoModal isOpen={showModal} onClose={handleCloseModal} title={videos[selectedVideo].title} videoUrl={videos[selectedVideo].modalVideoUrl} onTestAnother={handleTestAnother} />}

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <header className="text-center mb-16 space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
            <span className="text-4xl md:text-5xl mr-2"></span>
            Clip<span className="text-red-500">HOT </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">Transforme a foto de qualquer gostosa em vídeos +18 com um toque! Escolha alguma das gostosas abaixo e veja o antes → depois 🔥 </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {videos.map((video, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <VideoBlock 
                title={video.title} 
                videoUrl={video.blockVideoUrl} 
                modalVideoUrl={video.modalVideoUrl}
                onClick={() => handleVideoClick(index)} 
              />
            </div>
          ))}
        </div>

        <div className="text-center space-y-8 animate-fade-in">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text:3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
              Pronto para criar sua própria transformação?
            </h2>
            <p className="text-lg text-white/90 drop-shadow-md">
              Escolha uma foto de qualquer pessoa e crie seu próprio video 👇
            </p>
          </div>
          
          <button onClick={() => navigate("/transformar")} className="py-5 px-12 rounded-full gradient-primary text-white font-bold text-xl btn-glossy shadow-glow transition-smooth hover:scale-110 animate-pulse-glow">
            Testar com outra pessoa
          </button>
        </div>
      </div>

      {/* O componente AgeConfirmation agora é renderizado aqui e gerencia seu próprio estado via localStorage */}
      <AgeConfirmation onConfirm={handleAgeConfirm} />
    </div>
  );
};

export default Index;