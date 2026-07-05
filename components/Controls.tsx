interface PauseButtonProps {
  visivel: boolean;
  pausado: boolean;
  onPausar: () => void;
  onRetomar: () => void;
}

export function PauseButton({ visivel, pausado, onPausar, onRetomar }: PauseButtonProps) {
  return (
    <button
      onClick={pausado ? onRetomar : onPausar}
      aria-label={pausado ? "Retomar apresentação" : "Pausar apresentação"}
      className={`fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-transparent transition-all duration-500 hover:border-white/40 hover:text-white/60 ${
        visivel ? "text-white/30" : "pointer-events-none text-transparent"
      }`}
    >
      {pausado ? (
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
          <path d="M0 0L14 8L0 16V0Z" />
        </svg>
      ) : (
        <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor">
          <rect width="3" height="16" rx="1" />
          <rect x="9" width="3" height="16" rx="1" />
        </svg>
      )}
    </button>
  );
}
