interface OptionButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

const OptionButton = ({ label, isSelected, onClick }: OptionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative py-4 px-6 rounded-2xl font-semibold transition-smooth
        ${isSelected 
          ? 'gradient-primary text-white shadow-glow border-2 border-primary animate-pulse-glow scale-105' 
          : 'bg-card text-foreground border-2 border-border hover:border-primary/50 hover:scale-102'
        }
      `}
    >
      {label}
      {isSelected && (
        <div className="absolute inset-0 rounded-2xl bg-white/20 animate-shine" />
      )}
    </button>
  );
};

export default OptionButton;
