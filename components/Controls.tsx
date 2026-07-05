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
      className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 select-none items-center justify-center rounded-full border border-dark/30 bg-transparent text-dark/40 transition-all duration-500 hover:border-dark/50 hover:text-dark/70 md:border-white/30 md:text-white/40 md:hover:border-white/50 md:hover:text-white/70 ${
        visivel ? "" : "pointer-events-none text-transparent md:text-transparent"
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
