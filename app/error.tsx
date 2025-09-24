'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-fg mb-4">
          Something went wrong!
        </h2>
        <p className="text-muted mb-6">
          {error.message || 'An unexpected error occurred'}
        </p>
        <button
          onClick={reset}
          className="bg-accent text-bg px-6 py-3 border-2 border-accent hover:bg-bg hover:text-accent transition-colors duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
