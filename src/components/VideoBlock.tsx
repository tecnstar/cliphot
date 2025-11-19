interface VideoBlockProps {
  title: string;
  videoUrl: string;
  onClick: () => void;
}

const VideoBlock = ({ title, videoUrl, onClick }: VideoBlockProps) => {
  const isVideo = videoUrl.endsWith('.mp4');
  
  return (
    <div 
      className="relative rounded-3xl overflow-hidden shadow-glossy cursor-pointer transform transition-smooth hover:scale-105 hover:shadow-glow group"
      onClick={onClick}
    >
      <div className="aspect-[9/16] bg-muted relative">
        {isVideo ? (
          <video 
            src={videoUrl} 
            className="w-full h-full object-cover"
            loop
            muted
            playsInline
            autoPlay
          />
        ) : (
          <img 
            src={videoUrl} 
            alt={title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 right-0 bg-white py-3 px-4">
          <h3 className="text-xl font-bold text-center text-black">{title}</h3>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <button className="w-full py-3 px-6 rounded-full gradient-primary text-white font-semibold btn-glossy shadow-glow transition-smooth hover:scale-105 animate-pulse-glow">
            Ver transformação
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoBlock;