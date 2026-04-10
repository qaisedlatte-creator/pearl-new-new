export default function TradeRouteMap() {
  return (
    <div className="site-card overflow-hidden p-6 sm:p-10">
      <svg
        viewBox="0 0 960 420"
        role="img"
        aria-label="Trade route from India to UAE to Kuwait"
        className="h-full w-full"
      >
        <rect x="0" y="0" width="960" height="420" fill="#FFFFFF" />
        <path
          d="M80 330 C220 240, 290 240, 420 200 S650 150, 820 110"
          fill="none"
          stroke="#1E3A8A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 14"
        />
        <path
          d="M70 340 H170 M390 200 H500 M760 110 H860"
          stroke="#D7DFEB"
          strokeWidth="1"
        />
        <path
          d="M120 70V360 M440 40V300 M800 30V250"
          stroke="#D7DFEB"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        <g>
          <rect x="70" y="295" width="120" height="70" rx="12" fill="#F4F7FB" />
          <text x="96" y="322" fill="#001F3F" fontSize="16" fontFamily="serif">
            India
          </text>
          <text x="96" y="344" fill="#374151" fontSize="12">
            Sourcing Hub
          </text>
        </g>

        <g>
          <rect x="390" y="165" width="140" height="76" rx="12" fill="#F4F7FB" />
          <text x="420" y="194" fill="#001F3F" fontSize="16" fontFamily="serif">
            UAE
          </text>
          <text x="420" y="216" fill="#374151" fontSize="12">
            Trade Hub
          </text>
        </g>

        <g>
          <rect x="760" y="75" width="130" height="74" rx="12" fill="#F4F7FB" />
          <text x="790" y="103" fill="#001F3F" fontSize="16" fontFamily="serif">
            Kuwait
          </text>
          <text x="790" y="125" fill="#374151" fontSize="12">
            GCC Growth
          </text>
        </g>
      </svg>
    </div>
  );
}
