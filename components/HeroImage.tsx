import { existsSync } from "fs";
import path from "path";

// Shows /public/hero.jpg (a real bride or outfit) inside an arched frame.
// Until that photo is added, the arch shows a gold jaal (lattice) embroidery motif.
export default function HeroImage() {
  const hasPhoto = existsSync(path.join(process.cwd(), "public", "hero.jpg"));
  return (
    <figure className="arch">
      {hasPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/hero.jpg" alt="A Lahore bride in her bridal outfit" />
      ) : (
        <svg viewBox="0 0 300 400" role="img" aria-label="Gold zardozi-style embroidery pattern">
          <defs>
            <pattern id="jaal" width="50" height="60" patternUnits="userSpaceOnUse">
              <path d="M25 2 C38 14 38 26 25 30 C12 26 12 14 25 2Z M25 30 C38 34 38 46 25 58 C12 46 12 34 25 30Z" fill="none" stroke="#c39a4f" strokeWidth="1" opacity=".55" />
              <circle cx="25" cy="30" r="2.4" fill="#e6cd96" />
              <circle cx="0" cy="0" r="1.6" fill="#c39a4f" opacity=".7" />
              <circle cx="50" cy="0" r="1.6" fill="#c39a4f" opacity=".7" />
              <circle cx="0" cy="60" r="1.6" fill="#c39a4f" opacity=".7" />
              <circle cx="50" cy="60" r="1.6" fill="#c39a4f" opacity=".7" />
            </pattern>
            <radialGradient id="glow" cx="50%" cy="42%" r="60%">
              <stop offset="0" stopColor="#7a2a36" /><stop offset="1" stopColor="#2a0a10" />
            </radialGradient>
          </defs>
          <rect width="300" height="400" fill="url(#glow)" />
          <rect width="300" height="400" fill="url(#jaal)" className="jaal" />
          <g transform="translate(150 190)"><g>
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} transform={`rotate(${i * 30})`} d="M0 -12 C14 -32 14 -54 0 -70 C-14 -54 -14 -32 0 -12Z" fill="none" stroke="#e6cd96" strokeWidth="1.3" />
            ))}
            <circle r="10" fill="none" stroke="#e6cd96" strokeWidth="1.3" />
            <circle r="4" fill="#e6cd96" />
            <circle r="84" fill="none" stroke="#c39a4f" strokeWidth="1" strokeDasharray="2 5" />
          </g></g>
        </svg>
      )}
    </figure>
  );
}
