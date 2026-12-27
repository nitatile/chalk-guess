export function TitleArt() {
  const card = (x: number, rot: number, rank: string, red: boolean, fill = "#fbf8ef") => <g transform={"translate(" + x + " 120) rotate(" + rot + ")"}>
    <rect x="-44" y="-62" width="88" height="124" rx="9" fill="#000" opacity=".3" transform="translate(4 7)" />
    <rect x="-44" y="-62" width="88" height="124" rx="9" fill={fill} stroke="#c9c1a8" strokeWidth="2" />
    <text x="-33" y="-38" fontSize="20" fontWeight="900" fill={red ? "#c2303b" : "#1b2530"} textAnchor="middle">{rank}</text>
    <text y="16" fontSize="54" fontWeight="900" fill={red ? "#c2303b" : "#1b2530"} textAnchor="middle">{red ? "♦" : "♣"}</text>
  </g>;
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <radialGradient id="lamp" r="60%"><stop offset="0" stopColor="#fff2b8" stopOpacity=".55" /><stop offset="1" stopColor="#fff2b8" stopOpacity="0" /></radialGradient>
      <pattern id="cardback" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#f0c95a" /><rect width="5" height="10" fill="#fbe39a" /></pattern>
    </defs>
    <circle cx="160" cy="118" r="112" fill="url(#lamp)" />
    {card(78, -16, "7", true)}
    <g transform="translate(160 120) rotate(2)"><rect x="-44" y="-62" width="88" height="124" rx="9" fill="#000" opacity=".3" transform="translate(4 7)" /><rect x="-44" y="-62" width="88" height="124" rx="9" fill="url(#cardback)" stroke="#8a6a16" strokeWidth="3" />
      <rect x="-32" y="-50" width="64" height="100" rx="5" fill="none" stroke="#8a6a16" strokeWidth="2" /><text y="14" fontSize="48" fontWeight="900" fill="#8a2a36" textAnchor="middle">?</text></g>
    {card(242, 16, "K", false)}
    <g transform="translate(160 232)">{[-60, -20, 20, 60].map((x, i) => <g key={x} transform={"translate(" + x + " " + (i % 2 ? 2 : -2) + ")"}>
      <ellipse rx="18" ry="7" cy="5" fill="#000" opacity=".3" />
      <ellipse rx="18" ry="7" fill={i === 1 ? "var(--signal)" : ["#c2303b", "#1f4a8a", "#2b6b3f", "#1b2530"][i]} stroke="#fff" strokeWidth="2" strokeDasharray="5 4" />
    </g>)}</g>
  </svg>;
}
