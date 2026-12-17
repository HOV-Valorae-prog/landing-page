// Animated ecosystem map: Valorae at the centre, connecting every side of the industry.
const NODES = ["Brides", "Boutiques", "Designers", "Artisans", "Fabric suppliers", "Global buyers"];

export default function Network() {
  const R = 165;
  const pts = NODES.map((label, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return { label, x: Math.cos(a) * R, y: Math.sin(a) * R };
  });
  return (
    <svg className="network" viewBox="-250 -230 500 460" role="img" aria-label="The Valorae ecosystem connects brides, boutiques, designers, artisans, fabric suppliers and global buyers">
      <defs>
        <radialGradient id="core" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#f3dfae" /><stop offset="100%" stopColor="#c9a45c" />
        </radialGradient>
      </defs>
      <circle r={R} className="orbit" />
      <circle r={R * 0.55} className="orbit o2" />
      {pts.map((p, i) => {
        const q = pts[(i + 1) % pts.length];
        return <line key={`r${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} className="rim" />;
      })}
      {pts.map((p, i) => (
        <g key={p.label}>
          <path id={`spoke${i}`} d={`M0 0 L${p.x} ${p.y}`} className="spoke" />
          <circle r="3" className="pulse">
            <animateMotion dur={`${2.6 + i * 0.35}s`} repeatCount="indefinite" keyPoints={i % 2 ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear">
              <mpath href={`#spoke${i}`} />
            </animateMotion>
          </circle>
        </g>
      ))}
      {pts.map((p, i) => (
        <g key={`n${p.label}`} className="node" style={{ animationDelay: `${i * -0.8}s` }} transform={`translate(${p.x} ${p.y})`}>
          <circle r="30" className="node-ring" />
          <circle r="22" className="node-dot" />
          <text y={p.y < -10 ? -44 : 50} textAnchor="middle" className="node-label">{p.label}</text>
        </g>
      ))}
      <circle r="58" className="core-halo" />
      <circle r="46" fill="url(#core)" />
      <text y="6" textAnchor="middle" className="core-label">Valorae</text>
    </svg>
  );
}
