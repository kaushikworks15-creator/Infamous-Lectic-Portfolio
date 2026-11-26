export function BackgroundBrushMarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 1024"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full blur-[1.1px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          fill="#E6B530"
          fillOpacity="0.32"
          style={{ fontFamily: 'var(--font-drunk)', letterSpacing: '0.12em' }}
          fontSize="62"
        >
          {/* Top-center-left faint tilted letters */}
          <text transform="translate(300, 12) rotate(24)">TFOLIO</text>
          <text transform="translate(278, 86) rotate(24)">LIO</text>

          {/* Diagonal sweeping letters passing gently behind NA / WAZ */}
          <text transform="translate(205, 505) rotate(-18)">PORTFOLIO</text>

          {/* Upper-right tilted letters beside portrait */}
          <text transform="translate(940, 235) rotate(68)">POR</text>
          <text transform="translate(972, 375) rotate(68)">T</text>

          {/* Bottom-left cropped letters */}
          <text transform="translate(-18, 995) rotate(-14)">PORTF</text>

          {/* Bottom-center-right letters under About me */}
          <text transform="translate(860, 912) rotate(22)">TFO</text>
          <text transform="translate(918, 995) rotate(22)">LIO</text>

          {/* Far-right edge letters below tall portrait */}
          <text transform="translate(1320, 745) rotate(26)">POR</text>
          <text transform="translate(1275, 825) rotate(26)">OLIO</text>
        </g>
      </svg>
    </div>
  );
}
