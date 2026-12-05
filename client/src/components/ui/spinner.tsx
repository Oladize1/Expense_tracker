export const Spinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-light-surface/80 backdrop-blur-xs">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-light-surface-container-highest border-t-light-primary" />
    </div>
  );
};
