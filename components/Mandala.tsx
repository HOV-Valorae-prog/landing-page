// Decorative mehndi-inspired mandala drawn from code (no images needed).
export default function Mandala({ className = "" }: { className?: string }) {
  const ring = (n: number, r: number, el: (a: number, i: number) => React.ReactNode) =>
    Array.from({ length: n }, (_, i) => el((360 / n) * i, i));
  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        {[190, 150, 112, 60, 30].map((r) => <circle key={r} r={r} opacity={0.5} />)}
        {ring(24, 150, (a) => <path key={a} transform={`rotate(${a})`} d="M0 -112 C 18 -130, 18 -150, 0 -186 C -18 -150, -18 -130, 0 -112 Z" />)}
        {ring(24, 150, (a) => <circle key={`d${a}`} transform={`rotate(${a + 7.5})`} cx="0" cy="-170" r="3" opacity={0.8} />)}
        {ring(12, 112, (a) => <path key={`p${a}`} transform={`rotate(${a})`} d="M0 -30 C 26 -55, 26 -90, 0 -110 C -26 -90, -26 -55, 0 -30 Z" />)}
        {ring(12, 112, (a) => <path key={`q${a}`} transform={`rotate(${a + 15})`} d="M0 -60 C 10 -75, 10 -90, 0 -100 C -10 -90, -10 -75, 0 -60 Z" opacity={0.7} />)}
        {ring(8, 30, (a) => <path key={`c${a}`} transform={`rotate(${a})`} d="M0 0 C 10 -10, 10 -22, 0 -30 C -10 -22, -10 -10, 0 0 Z" />)}
        {ring(48, 190, (a) => <line key={`l${a}`} transform={`rotate(${a})`} x1="0" y1="-190" x2="0" y2="-198" opacity={0.6} />)}
      </g>
    </svg>
  );
}
