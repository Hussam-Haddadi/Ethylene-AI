export default function TemperatureIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v6m0 0v8m0-8a2 2 0 100-4 2 2 0 000 4zm0 8v6m0-6a4 4 0 01-4-4V6a4 4 0 118 0v2a4 4 0 01-4 4z" />
    </svg>
  );
}

