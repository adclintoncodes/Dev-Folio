export function PiggyBank({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      className={`block h-auto overflow-visible ${className}`}
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="102" cy="108" rx="78" ry="26" fill="#F8D5DE" />

      <path
        d="M162 104c10 2 14 10 8 15-6 5-13 1-12-5 .6-4 5-6 8-3"
        stroke="#5C1520"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      <rect x="66" y="112" width="16" height="18" rx="7" fill="#F4C6CE" stroke="#5C1520" strokeWidth="2.8" />
      <rect x="116" y="114" width="16" height="16" rx="7" fill="#F4C6CE" stroke="#5C1520" strokeWidth="2.8" />

      <ellipse cx="100" cy="90" rx="60" ry="36" fill="#F6C8D0" stroke="#5C1520" strokeWidth="3.2" />

      <ellipse cx="132" cy="64" rx="13" ry="15" fill="#F6C8D0" stroke="#5C1520" strokeWidth="3" />
      <ellipse cx="133" cy="67" rx="6" ry="8.5" fill="#FBE4EA" />

      <ellipse cx="154" cy="94" rx="20" ry="14.5" fill="#F8D4DC" stroke="#5C1520" strokeWidth="3.2" />
      <ellipse cx="148" cy="94" rx="2" ry="3" fill="#5C1520" />
      <ellipse cx="160" cy="94" rx="2" ry="3" fill="#5C1520" />

      <circle cx="128" cy="82" r="3.4" fill="#3A2428" />
      <circle cx="129.2" cy="80.8" r="1.15" fill="#fff" />

      <rect x="92" y="68" width="22" height="3.4" rx="1.6" fill="#5C1520" opacity="0.75" />

      <g
        className="origin-center animate-coin-drop"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <g stroke="#E3A31E" strokeWidth="2.5" strokeLinecap="round">
          <path d="M78 28l8 7" />
          <path d="M92 18v9" />
          <path d="M106 24l-7 7" />
        </g>
        <circle cx="104" cy="44" r="12.5" fill="#F6C24A" stroke="#E09A16" strokeWidth="2.2" />
        <circle cx="104" cy="44" r="8.6" fill="#FFE08A" />
        <text
          x="104"
          y="49"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#8A5A10"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          $
        </text>
      </g>
    </svg>
  );
}
