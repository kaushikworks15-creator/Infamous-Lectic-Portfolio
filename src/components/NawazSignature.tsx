export function NawazSignature({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="12 10 150 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <g
        transform="rotate(-14 90 42)"
        stroke="#313030"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* N */}
        <path d="M22 56 L18 24 C18 21 21 21 23 24 L37 50 C39 53 41 52 41 48 L43 19" />
        {/* a */}
        <path d="M56 39 C50 36 45 43 47 49 C49 53 55 49 57 42 L57 49 C58 51 61 49 63 44" />
        {/* w */}
        <path d="M63 44 L67 49 C69 51 71 48 73 41 L76 48 C78 50 81 47 84 38" />
        {/* a */}
        <path d="M95 39 C89 37 85 43 87 48 C89 51 94 48 96 42 L96 48 C97 50 100 48 102 44" />
        {/* z + flourish */}
        <path d="M103 38 L116 37 L103 49 L119 47 C126 46 135 44 146 42" />
        {/* trailing dot */}
        <circle cx="155" cy="43" r="1.8" fill="#313030" stroke="none" />
      </g>
    </svg>
  );
}
