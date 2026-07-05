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
      className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 select-none items-center justify-center rounded-full border border-white/30 bg-transparent transition-all duration-500 hover:border-white/50 hover:text-white/70 ${
        visivel ? "text-white/40" : "pointer-events-none text-transparent"
      }`}
    >
      {pausado ? (
        <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor">
          <path d="M0 0L18 10L0 20V0Z" />
        </svg>
      ) : (
        <svg width="16" height="20" viewBox="0 0 16 20" fill="currentColor">
          <rect width="4" height="20" rx="1" />
          <rect x="12" width="4" height="20" rx="1" />
        </svg>
      )}
    </button>
  );
}
