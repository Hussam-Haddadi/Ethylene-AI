export default function GoogleMapsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Google Maps Pin Icon - Classic 4-color design */}
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill="url(#googleMapsGradient)"
      />
      <circle cx="12" cy="9" r="2.5" fill="white" />
      <defs>
        <linearGradient id="googleMapsGradient" x1="5" y1="2" x2="19" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EA4335" />
          <stop offset="33%" stopColor="#FBBC04" />
          <stop offset="66%" stopColor="#34A853" />
          <stop offset="100%" stopColor="#4285F4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

