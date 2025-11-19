import { Check, ImageIcon, Video } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Planos = () => {
  const navigate = useNavigate();

  const plan = {
    name: "Plano Único",
    price: "29,90",
    features: [
      "Redirecionamento para a ferramenta com créditos iniciais para gerar seu vídeo ou imagem"
    ]
  };

  return (
    <div className="min-h-screen gradient-bg py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            Planos Únicos
          </h1>
          <p className="text-xl text-white/90 drop-shadow-md max-w-2xl mx-auto">
            Escolha o plano perfeito para suas necessidades e comece a transformar suas imagens hoje mesmo
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative rounded-3xl p-8 transition-smooth hover:scale-105 animate-fade-in bg-gradient-to-b from-primary/20 to-card border-2 border-primary shadow-glow">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-gradient-to-r from-primary to-primary-glow text-white text-sm font-bold px-4 py-1 rounded-full shadow-glow">
                MELHOR ESCOLHA
              </span>
            </div>

            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h2>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-primary text-xl font-semibold">R$</span>
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-background/50 rounded-xl p-4 text-center border border-border/50">
                  <Video className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-white/70">Vídeos</div>
                </div>
                <div className="bg-background/50 rounded-xl p-4 text-center border border-border/50">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-white/70">Imagens</div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3">
                <p className="text-sm text-yellow-200 text-center font-medium">
                  Atenção: A compra pode levar até 4 minutos para ser processada.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-white text-sm">Recursos inclusos:</h3>
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-white/90 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  // Aqui você pode adicionar a lógica de pagamento
                  console.log(`Plano selecionado: ${plan.name}`);
                }}
                className="w-full py-4 px-6 rounded-full font-bold transition-smooth gradient-primary text-white shadow-glow hover:scale-105 animate-pulse-glow"
              >
                Adquirir {plan.name}
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate(-1)}
            className="text-white/70 hover:text-white transition-colors underline"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Planos;
