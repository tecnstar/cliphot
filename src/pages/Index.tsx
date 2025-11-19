import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import VideoBlock from "@/components/VideoBlock";
import VideoModal from "@/components/VideoModal";
import LoadingScreen from "@/components/LoadingScreen";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import testVideo from "@/assets/test-video.mp4";

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);
  const videos = [{
    title: "Transformação Estilo 1",
    videoUrl: testVideo
  }, {
    title: "Transformação Estilo 2",
    videoUrl: testVideo
  }, {
    title: "Transformação Estilo 3",
    videoUrl: testVideo
  }];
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
  return <div className="min-h-screen gradient-bg">
      {isLoading && <LoadingScreen messages={["Gerando vídeo, aplicando efeitos..."]} duration={3000} onComplete={handleLoadingComplete} />}

      {showModal && selectedVideo !== null && <VideoModal isOpen={showModal} onClose={handleCloseModal} title={videos[selectedVideo].title} videoUrl={videos[selectedVideo].videoUrl} onTestAnother={handleTestAnother} />}

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header com botão de login */}
        <div className="flex justify-end mb-8">
          <Link to="/login">
            <Button variant="outline" className="bg-card/80 backdrop-blur-sm hover:bg-card">
              Entrar
            </Button>
          </Link>
        </div>

        <header className="text-center mb-16 space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
            Rosto Trocado
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">Transforme rostos em vídeos incríveis com um toque! </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {videos.map((video, index) => <div key={index} className="animate-fade-in" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <VideoBlock title={video.title} videoUrl={video.videoUrl} onClick={() => handleVideoClick(index)} />
            </div>)}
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
    </div>;
};
export default Index;
