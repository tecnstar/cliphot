import { useState } from "react";
import { useNavigate } from "react-router-dom";
import VideoBlock from "@/components/VideoBlock";
import VideoModal from "@/components/VideoModal";
import LoadingScreen from "@/components/LoadingScreen";
import video1 from "@/assets/video1.mp4";
import video2 from "@/assets/video2.mp4";
import video3 from "@/assets/video3.mp4";
import video4 from "@/assets/video4.mp4";
import video5 from "@/assets/video5.mp4";
import video6 from "@/assets/video6.mp4";

const Index = () => {
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const videos = [
    {
      title: "Transformação Estilo 1",
      videoUrl: video1,
      modalVideoUrl: video4
    },
    {
      title: "Transformação Estilo 2", 
      videoUrl: video2,
      modalVideoUrl: video5
    },
    {
      title: "Transformação Estilo 3",
      videoUrl: video3,
      modalVideoUrl: video6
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

  return (
    <div className="min-h-screen gradient-bg">
      {isLoading && <LoadingScreen messages={["Gerando vídeo, aplicando efeitos..."]} duration={3000} onComplete={handleLoadingComplete} />}

      {showModal && selectedVideo !== null && (
        <VideoModal 
          isOpen={showModal} 
          onClose={handleCloseModal} 
          title={videos[selectedVideo].title} 
          videoUrl={videos[selectedVideo].modalVideoUrl} 
          onTestAnother={handleTestAnother} 
        />
      )}

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <header className="text-center mb-16 space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
            Rosto Trocado
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">Transforme rostos em vídeos incríveis com um toque! </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {videos.map((video, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <VideoBlock title={video.title} videoUrl={video.videoUrl} onClick={() => handleVideoClick(index)} />
            </div>
          ))}
        </div>

        <div className="text-center space-y-8 animate-fade-in">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
              Pronto para criar sua própria transformação?
            </h2>
            <p className="text-lg text-white/90 drop-shadow-md">
              Use sua foto e escolha entre diversos efeitos especiais para criar vídeos únicos e surpreendentes!
            </p>
          </div>
          
          <button onClick={() => navigate("/transformar")} className="py-5 px-12 rounded-full gradient-primary text-white font-bold text-xl btn-glossy shadow-glow transition-smooth hover:scale-110 animate-pulse-glow">
            Testar com outra pessoa
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;