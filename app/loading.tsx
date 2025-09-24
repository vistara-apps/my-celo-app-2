export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="animate-pulse">
        <div className="bg-border h-8 w-32 mb-4"></div>
        <div className="bg-border h-16 w-24 mx-auto mb-4"></div>
        <div className="bg-border h-4 w-20 mx-auto"></div>
      </div>
    </div>
  );
}
