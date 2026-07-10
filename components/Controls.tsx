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
      className={`fixed z-50 flex h-14 w-14 select-none items-center justify-center rounded-full border border-white/30 bg-black/30 text-white/60 backdrop-blur-sm transition-all duration-500 hover:border-white/50 hover:text-white/80 ${
        visivel ? "" : "pointer-events-none text-transparent"
      }`}
      style={{
        bottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1.5rem + env(safe-area-inset-right, 0px))",
      }}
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
