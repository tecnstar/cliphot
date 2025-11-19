import { useEffect, useState } from "react";

interface LoadingScreenProps {
  messages: string[];
  duration?: number;
  onComplete: () => void;
}

const LoadingScreen = ({ messages, duration = 3000, onComplete }: LoadingScreenProps) => {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const messageInterval = duration / messages.length;
    const interval = setInterval(() => {
      setCurrentMessage((prev) => {
        if (prev < messages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, messageInterval);

    const timeout = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [messages, duration, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center gradient-bg animate-fade-in">
      <div className="text-center space-y-6 px-6">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 rounded-full gradient-primary animate-ping opacity-75" />
          <div className="relative w-24 h-24 rounded-full gradient-primary animate-pulse-glow flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-background" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg animate-pulse">
            {messages[currentMessage]}
          </h3>
          <div className="flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full gradient-secondary"
                style={{
                  animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
