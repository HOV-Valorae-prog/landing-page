import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Network from "@/components/Network";
import Enquiry from "@/components/Enquiry";
import { BRAND, CALC_URL, CONTACT_EMAIL, FEEDBACK_API, HANDLE, IG_URL, IMPACT, PARTNERS, PHASE, REVENUE, SEEKING, VERTICALS } from "@/lib/site";

const CRAFTS = ["Zardozi", "Dabka", "Naqshi", "Tilla", "Threadwork", "Gota", "Banarasi", "Raw silk", "Tissue", "Organza", "Kundan", "Couture"];

function Head({ n, k, title, sub, center = false, light = false }: { n: string; k: string; title: React.ReactNode; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`head reveal ${center ? "center" : ""} ${light ? "light" : ""}`}>
      <p className="kicker"><span>{n}</span>{k}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const phases = [
    { k: "now", t: "Now", d: "Pilot operations in Lahore" },
    { k: "next", t: "Next", d: "Product & network expansion" },
    { k: "later", t: "Later", d: "Ecosystem scale & international reach" },
  ] as const;

  return (
    <>
      <Effects />
      <Nav brand={BRAND} />

      {/* HERO */}
      <section className="hero" id="top">
        <div className="grid-bg" aria-hidden />
        <div className="blob b1" /><div className="blob b2" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow reveal">Bridal-tech · Lahore, Pakistan</p>
            <h1 className="reveal d1">Digitising the bridal industry, <em>one connection at a time.</em></h1>
            <p className="hero-sub reveal d2">
              {BRAND} is building a connected digital ecosystem for Pakistan&apos;s traditional bridal-wear industry, bringing brides,
              boutiques, designers and skilled artisans together through technology, structured discovery and intelligent matching.
            </p>
            <div className="hero-cta reveal d3">
              <a className="btn btn-gold" href="#contact">Partner with {BRAND} <span aria-hidden>→</span></a>
              <a className="btn btn-ghost" href="#ecosystem">Explore the ecosystem</a>
            </div>
          </div>
          <div className="hero-art reveal d2"><Network /></div>
        </div>
      </section>

      {/* SNAPSHOT */}
      <section className="snapshot" aria-label="Company snapshot">
        <div className="wrap"><div className="snap-grid reveal">
          <div><b>Early-stage</b><span>Moving from product development into pilot operations</span></div>
          <div><b>Lahore</b><span>Primary market</span></div>
          <div><b data-count="3">3</b><span>Boutiques onboarded in the pilot</span></div>
          <div><b data-count="9">9</b><span>Ecosystem verticals planned</span></div>
          <div><b data-count="90">90</b><span>Day pilot with official partner Naz Couture</span></div>
        </div></div>
      </section>

      {/* ABOUT: PROBLEM / SOLUTION */}
      <section className="about" id="about">
        <div className="wrap">
          <Head n="01" k="The opportunity" title={<>A commercially significant industry, <em>still running offline.</em></>}
            sub="Pakistan's bridal-wear industry is rich in craftsmanship, but its business ecosystem is fragmented and still depends on referrals, conventional discovery and offline networks." />
          <div className="ps-grid">
            <article className="ps reveal">
              <span className="tag">For brides</span>
              <h3>Hard to find the right fit</h3>
              <p>Brides struggle to identify boutiques that match their budget, design preferences and timeline.</p>
            </article>
            <article className="ps reveal d1">
              <span className="tag">For businesses</span>
              <h3>No structured access to customers</h3>
              <p>Boutiques and independent bridal businesses lack digital channels to reach relevant customers.</p>
            </article>
            <article className="ps solution reveal d2">
              <span className="tag">The {BRAND} approach</span>
              <h3>Structured, technology-enabled matching</h3>
              <p>A discovery and matching infrastructure that connects both sides of the industry, built as an ecosystem rather than a standalone app.</p>
            </article>
          </div>
          <div className="why reveal">
            <h3>Why now</h3>
            <ul>
              <li>Consumers expect convenient, technology-enabled discovery.</li>
              <li>Traditional businesses need digital infrastructure to stay competitive.</li>
              <li>Small businesses need cost-effective access to the right customers.</li>
              <li>Pakistan&apos;s established fashion and textile base is ready for technology-led modernisation.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CRAFT STRIP */}
      <div className="marquee" aria-hidden>
        <div className="track">{[...CRAFTS, ...CRAFTS].map((w, i) => <span key={i}>{w}<i>✦</i></span>)}</div>
      </div>

      {/* ECOSYSTEM */}
      <section className="eco" id="ecosystem">
        <div className="wrap">
          <Head n="02" k="The ecosystem" title={<>Nine verticals. <em>One connected industry.</em></>}
            sub="The long-term vision is an interconnected ecosystem, built in phases, starting with discovery and business enablement." />
          <div className="phases">
            {phases.map((ph, pi) => (
              <div className={`phase reveal d${pi}`} key={ph.k}>
                <div className="phase-head"><span className={`dot ${ph.k}`} /><h3>{ph.t}</h3><p>{ph.d}</p></div>
                <div className="phase-list">
                  {VERTICALS.filter((v) => PHASE[v.status] === ph.k).map((v) => (
                    <article className="vert tilt" key={v.name}>
                      <div className="vert-top"><h4>{v.name}</h4><span className={`status ${ph.k}`}>{v.status}</span></div>
                      <p>{v.text}</p>
                      {v.link && <a href={CALC_URL} className="vert-link">Try the tool <span aria-hidden>→</span></a>}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NATIONAL IMPACT */}
      <section className="impact" id="impact">
        <div className="wrap">
          <Head n="03" k="National impact" light title={<>Supporting Pakistan&apos;s <em>digital, SME and craft economy.</em></>}
            sub="The bridal-wear sector is built on small businesses, independent designers, women entrepreneurs and skilled artisans. Here is where Valorae aims to contribute." />
          <div className="impact-grid reveal">
            {IMPACT.map((x, i) => (
              <article className="imp" key={x.k}>
                <span className="imp-k">{x.k}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>
          <p className="note reveal">These are intended contributions and long-term opportunities, not claims of employment, export or training outcomes already achieved.</p>
        </div>
      </section>

      {/* BUSINESS MODEL */}
      <section className="model" id="model">
        <div className="wrap">
          <Head n="04" k="Business model" title={<>Revenue built on <em>measurable introductions.</em></>}
            sub="A mix of transaction and subscription revenue that keeps the barrier to entry low for boutiques." />
          <div className="flow reveal" aria-label="How a transaction works">
            <div className="fstep"><span>1</span><b>Bride</b><p>Matched by budget, style and timeline</p></div>
            <div className="farrow" aria-hidden />
            <div className="fstep"><span>2</span><b>Boutique</b><p>Receives a 50% advance from the customer</p></div>
            <div className="farrow" aria-hidden />
            <div className="fstep gold"><span>3</span><b>{BRAND}</b><p>5–10% commission on the advance received</p></div>
          </div>
          <div className="model-grid">
            <div className="rev reveal">
              <h3>Revenue streams</h3>
              <ul>
                {REVENUE.map((r) => (
                  <li key={r.t}><div><b>{r.t}</b><p>{r.d}</p></div>{r.future && <span className="status later">Future</span>}</li>
                ))}
              </ul>
            </div>
            <div className="terms reveal d1">
              <h3>Partnership framework</h3>
              <dl>
                <div><dt data-count="90">90</dt><dd>Day initial pilot</dd></div>
                <div><dt data-count="12">12</dt><dd>Month partnership after the pilot</dd></div>
              </dl>
              <ul className="ticks">
                <li>Commission on the advance, not the total order value</li>
                <li>Optional monthly fee for select partners</li>
                <li>Lead-based model for emerging partners</li>
                <li>Fair, compatibility-led lead distribution</li>
                <li>Shared promotional responsibilities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEEKING */}
      <section className="seeking" id="seeking">
        <div className="wrap">
          <Head n="05" k="What we're seeking" center title={<>Let&apos;s build it <em>together.</em></>} />
          <div className="seek-grid">
            {SEEKING.map((s, i) => (
              <article className={`seek tilt reveal d${i % 3}`} key={s.t}>
                <span className="seek-n">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
          <div className="center reveal"><a className="btn btn-dark" href="#contact">Start a conversation <span aria-hidden>→</span></a></div>
        </div>
      </section>

      {/* TEAM & PARTNERS */}
      <section className="team" id="team">
        <div className="wrap">
          <Head n="06" k="Leadership & partners" title={<>The people <em>behind {BRAND}.</em></>} />
          <div className="team-grid">
            <article className="founder reveal">
              <div className="avatar" aria-hidden>NI</div>
              <div>
                <h3>Namirah Islam</h3>
                <p className="role">Founder &amp; Chief Executive Officer</p>
                <p>Responsible for {BRAND}&apos;s vision, product direction, strategic development, technology initiatives and boutique partnerships.</p>
                <ul className="chips">
                  {["Business strategy", "Product development", "Industry partnerships", "Commercial framework", "Investor & institutional engagement", "Operations"].map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </article>
            <div className="partners">
              {PARTNERS.map((p, i) => (
                <article className={`partner tilt reveal d${i + 1}`} key={p.name}>
                  <div className="mono"><span>{p.mono}</span></div>
                  <div>
                    <span className="tag">{p.role}</span>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    {p.link && <a href={p.link} target="_blank" rel="noreferrer">{p.linkText}</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker light"><span>07</span>Contact</p>
            <h2>Partner with {BRAND}. <em>Or simply tell us what you think.</em></h2>
            <p className="sub light">Investors, government bodies, incubators, boutiques, designers and artisans: send us a message and it goes straight to our team. We welcome feedback too.</p>
            <ul className="contact-list">
              {CONTACT_EMAIL && <li><span>Email</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
              <li><span>Instagram</span><a href={IG_URL} target="_blank" rel="noreferrer">@{HANDLE}</a></li>
              <li><span>Based in</span>Lahore, Pakistan</li>
            </ul>
          </div>
          <div className="reveal d1"><Enquiry api={FEEDBACK_API} /></div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <div className="logo">{BRAND}</div>
            <p>Digitising the bridal industry, one connection at a time.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#ecosystem">Ecosystem</a>
            <a href="#impact">Impact</a>
            <a href="#model">Business model</a>
            <a href={CALC_URL}>Style Guide Calculator</a>
            <a href={IG_URL} target="_blank" rel="noreferrer">Instagram</a>
            <a href={`${CALC_URL}/privacy`}>Privacy</a>
          </nav>
        </div>
        <p className="copy">© {new Date().getFullYear()} {BRAND} · Lahore, Pakistan</p>
      </footer>
    </>
  );
}
