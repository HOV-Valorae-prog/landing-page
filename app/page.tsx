import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import WordCycle from "@/components/WordCycle";
import Feedback from "@/components/Feedback";
import Mandala from "@/components/Mandala";
import { BRAND, CALC_URL, FEEDBACK_API, HANDLE, IG_URL, PARTNERS } from "@/lib/site";

const MARQUEE = ["Raw silk", "Zardozi", "Banarasi", "Gota patti", "Organza", "Velvet", "Kundan", "Polki", "Tissue", "Dabka", "Tilla", "Chiffon"];

export default function Home() {
  return (
    <>
      <Effects />
      <Nav brand={BRAND} calc={CALC_URL} />

      {/* HERO */}
      <section className="hero" id="top">
        <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
        <Mandala className="mandala" />
        <div className="hero-in">
          <p className="eyebrow reveal">Bridal styling · Pakistan</p>
          <h1 className="reveal d1">
            Styled for the bride<br /><em>you already are.</em>
          </h1>
          <p className="hero-sub reveal d2">
            The silhouettes, colours, fabrics and jewellery that make <b>you</b> glow — for your <WordCycle words={["Mehndi", "Mayun", "Nikah", "Barat", "Walima"]} /> and every moment in between.
          </p>
          <div className="hero-cta reveal d3">
            <a className="btn btn-gold" href={CALC_URL}>Discover your bridal style <span aria-hidden>→</span></a>
            <a className="btn btn-ghost" href="#about">Our story</a>
          </div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden>
        <div className="track">
          {[...MARQUEE, ...MARQUEE].map((w, i) => <span key={i}>{w}<i>✦</i></span>)}
        </div>
      </div>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker">About us</p>
            <h2>Every bride deserves to feel like herself — <em>only more radiant.</em></h2>
          </div>
          <div className="about-copy reveal d1">
            <p>
              {BRAND} is a bridal styling house for the modern Pakistani bride. We believe the most beautiful bridal look isn&apos;t the
              season&apos;s trend — it&apos;s the one made for your proportions, your height, your skin&apos;s natural glow and the story of your wedding.
            </p>
            <p>
              We bring together a stylist&apos;s eye, our heritage of craft and smart, private technology, so every bride can walk into her
              Mehndi, Nikah, Barat and Walima knowing she chose what is truly hers.
            </p>
          </div>
        </div>
        <div className="wrap pillars">
          {[
            ["✧", "Personal, not trendy", "Recommendations built around you — your silhouette, height, frame and undertone — never a one-size-fits-all lookbook."],
            ["❖", "Rooted in heritage", "Zardozi, gota, Banarasi and kundan: we style with the fabrics and crafts that make South Asian bridal wear unlike anything else."],
            ["♡", "Kind words, always", "Every body, every height, every skin tone is celebrated. We talk about balance and radiance — never labels or flaws."],
          ].map(([icon, t, d], i) => (
            <article className={`pillar tilt reveal d${i}`} key={t}>
              <div className="pillar-icon" aria-hidden>{icon}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* BRIDAL PROFILE TEASER */}
      <section className="profile">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker light">The Bridal Profile</p>
            <h2>Your personal style report, <em>in three minutes.</em></h2>
            <p className="muted-l">Our signature tool reads your silhouette and your glow, then builds a styling plan for every event — yours to keep as a PDF.</p>
            <a className="btn btn-gold" href={CALC_URL}>Try it free <span aria-hidden>→</span></a>
          </div>
          <ol className="steps">
            {[
              ["Your measurements", "Bust, waist, hips and height — weight is optional and always private."],
              ["Your glow", "A quick photo reads your undertone and depth on your own phone. It's never uploaded."],
              ["Your style plan", "See your silhouette and glow free, then unlock outfits, colours, fabrics, jewellery and makeup for every event."],
            ].map(([t, d], i) => (
              <li className={`step reveal d${i}`} key={t}>
                <span className="num">0{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="vm" id="vision">
        <div className="wrap">
          <p className="kicker center reveal">Vision &amp; mission</p>
          <div className="vm-grid">
            <article className="vision reveal">
              <Mandala className="vm-mandala" />
              <span className="tag">Our vision</span>
              <p className="big">
                A world where every South Asian bride walks into her wedding <em>confident, radiant and celebrated</em> — exactly as she is.
              </p>
            </article>
            <article className="mission reveal d1">
              <span className="tag">Our mission</span>
              <ul>
                <li><b>Make expert styling personal</b> — affordable and within reach of every bride, anywhere in Pakistan.</li>
                <li><b>Celebrate every bride</b> — every skin tone, body and height, in language that uplifts and never labels.</li>
                <li><b>Honour our craft</b> — keep heritage fabrics, embroidery and traditions at the heart of modern bridal style.</li>
                <li><b>Bring looks to life</b> — connect brides with trusted couture and fabric partners.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners" id="partners">
        <div className="wrap">
          <div className="reveal">
            <p className="kicker center">Our partners</p>
            <h2 className="center">From your style plan <em>to your wedding day.</em></h2>
          </div>
          <div className="partner-grid">
            {PARTNERS.map((p, i) => (
              <article className={`partner tilt reveal d${i}`} key={p.name}>
                <div className="mono"><span>{p.mono}</span></div>
                <span className="tag">{p.role}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </article>
            ))}
            <a className="partner join tilt reveal d2" href={IG_URL} target="_blank" rel="noreferrer">
              <div className="mono"><span>+</span></div>
              <span className="tag">Partner with us</span>
              <h3>Your brand here</h3>
              <p>Couturiers, jewellers, makeup artists and fabric houses — message us on Instagram to collaborate.</p>
            </a>
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="feedback" id="feedback">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker">Your voice</p>
            <h2>Tell us what you think. <em>We read every word.</em></h2>
            <p className="muted-d">Loved something? Wish we offered something new? Your feedback goes straight to our team and shapes what we create next.</p>
          </div>
          <div className="reveal d1"><Feedback api={FEEDBACK_API} /></div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final">
        <Mandala className="final-mandala" />
        <div className="wrap center reveal">
          <h2>Ready to meet <em>your bridal style?</em></h2>
          <a className="btn btn-gold" href={CALC_URL}>Start your Bridal Profile <span aria-hidden>→</span></a>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <div className="logo">{BRAND}</div>
            <p>Bridal styling for the bride you already are.</p>
          </div>
          <nav aria-label="Footer">
            <a href={IG_URL} target="_blank" rel="noreferrer">Instagram @{HANDLE}</a>
            <a href={CALC_URL}>Bridal Profile</a>
            <a href={`${CALC_URL}/contact`}>Contact</a>
            <a href={`${CALC_URL}/privacy`}>Privacy</a>
            <a href={`${CALC_URL}/terms`}>Terms</a>
          </nav>
        </div>
        <p className="copy">© {new Date().getFullYear()} {BRAND}</p>
      </footer>
    </>
  );
}
