import React from "react";

export function ContainerShipSvg({
  className = "w-36 h-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Container stacks */}
      <rect x="46" y="34" width="24" height="14" rx="2" fill="#F59E0B" />
      <rect x="72" y="34" width="24" height="14" rx="2" fill="#EA580C" />
      <rect x="98" y="34" width="24" height="14" rx="2" fill="#1E3A8A" />
      <rect x="124" y="34" width="24" height="14" rx="2" fill="#38BDF8" />

      <rect x="56" y="18" width="24" height="14" rx="2" fill="#1E3A8A" />
      <rect x="82" y="18" width="24" height="14" rx="2" fill="#F59E0B" />
      <rect x="108" y="18" width="24" height="14" rx="2" fill="#EA580C" />

      {/* Bridge / superstructure */}
      <rect x="154" y="16" width="22" height="32" rx="2" fill="#FFFFFF" stroke="#0F294A" strokeWidth="2.5" />
      <rect x="159" y="21" width="12" height="6" rx="1" fill="#BAE6FD" />
      <rect x="162" y="7" width="6" height="9" rx="1" fill="#EA580C" />

      {/* Ship hull */}
      <path
        d="M18 48H198L182 72H32L18 48Z"
        fill="#0F294A"
      />
      <path
        d="M25 60H190L182 72H32L25 60Z"
        fill="#EA580C"
      />
      {/* Portholes */}
      <circle cx="52" cy="54" r="2.5" fill="#BAE6FD" />
      <circle cx="68" cy="54" r="2.5" fill="#BAE6FD" />
      <circle cx="84" cy="54" r="2.5" fill="#BAE6FD" />
      {/* Waterline */}
      <path
        d="M8 76C22 71 36 81 50 76C64 71 78 81 92 76C106 71 120 81 134 76C148 71 162 81 176 76C190 71 204 81 212 76"
        stroke="#0284C7"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HarborCraneSvg({
  className = "w-28 h-28",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crane legs */}
      <path d="M36 130L48 45L62 45L74 130" stroke="#0F294A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M41 96H69" stroke="#0F294A" strokeWidth="3" />
      <path d="M44 70H66" stroke="#0F294A" strokeWidth="3" />
      {/* Boom arm */}
      <path d="M16 45H124" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
      <path d="M55 18L116 45" stroke="#0F294A" strokeWidth="2.5" />
      <path d="M55 18L22 45" stroke="#0F294A" strokeWidth="2.5" />
      <path d="M55 18V45" stroke="#0F294A" strokeWidth="4" />
      {/* Counterweight */}
      <rect x="16" y="39" width="14" height="12" rx="2" fill="#0F294A" />
      {/* Trolley & hanging container */}
      <rect x="94" y="42" width="14" height="8" rx="1.5" fill="#0F294A" />
      <line x1="101" y1="50" x2="101" y2="76" stroke="#0F294A" strokeWidth="2" strokeDasharray="3 2" />
      <rect x="86" y="76" width="30" height="16" rx="2" fill="#F59E0B" stroke="#0F294A" strokeWidth="2" />
      {/* Pier line */}
      <line x1="10" y1="130" x2="130" y2="130" stroke="#0F294A" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function CompassRoseSvg({
  className = "w-24 h-24",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      {/* Main 4 points */}
      <polygon points="60,12 68,52 60,60 52,52" fill="#EA580C" />
      <polygon points="60,108 68,68 60,60 52,68" fill="currentColor" opacity="0.85" />
      <polygon points="108,60 68,68 60,60 68,52" fill="currentColor" opacity="0.7" />
      <polygon points="12,60 52,68 60,60 52,52" fill="#F59E0B" />
      {/* Center */}
      <circle cx="60" cy="60" r="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function GradCapDiplomaSvg({
  className = "w-16 h-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mortarboard */}
      <path d="M40 12L72 26L40 40L8 26L40 12Z" fill="#0F294A" />
      <path d="M22 33V46C22 51 30 55 40 55C50 55 58 51 58 46V33" fill="#1E3A8A" />
      <path d="M64 29V45" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="64" cy="48" r="3.5" fill="#F59E0B" />
      {/* Rolled diploma */}
      <rect
        x="16"
        y="58"
        width="48"
        height="11"
        rx="5.5"
        fill="#FFFFFF"
        stroke="#0F294A"
        strokeWidth="2.2"
      />
      <rect x="37" y="56.5" width="7" height="14" rx="1.5" fill="#EA580C" />
    </svg>
  );
}
