export default function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Simplified Molecular Structure Icon */}
      <svg
        className="w-7 h-7"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Central atom - simple circle */}
        <circle cx="16" cy="16" r="4" fill="#ff8c42" />
        
        {/* Two outer atoms - ethylene structure */}
        <circle cx="8" cy="16" r="2.5" fill="#2ECC71" />
        <circle cx="24" cy="16" r="2.5" fill="#2ECC71" />
        
        {/* Bond lines - simple and clean */}
        <line x1="16" y1="16" x2="8" y2="16" stroke="#ff8c42" strokeWidth="1.5" />
        <line x1="16" y1="16" x2="24" y2="16" stroke="#ff8c42" strokeWidth="1.5" />
        
        {/* Single outer ring for minimalism */}
        <circle cx="16" cy="16" r="10" stroke="#2ECC71" strokeWidth="1" opacity="0.3" fill="none" />
      </svg>
      
      {/* Text */}
      <div className="flex flex-col">
        <span className="text-white font-bold text-xl tracking-tight leading-tight">
          Ethylene<span className="text-agri-orange">-AI</span>
        </span>
        <span className="text-green-50 text-[10px] leading-tight opacity-80">
          الذكاء الزراعي المتطور
        </span>
      </div>
    </div>
  );
}

