import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Network from "@/components/Network";
import Enquiry from "@/components/Enquiry";
import { BRAND, CALC_URL, CONTACT_EMAIL, FACTS, FOUNDER, HANDLE, IG_URL, WHATSAPP_URL } from "@/lib/site";

const CRAFTS = ["Zardozi", "Dabka", "Naqshi", "Tilla", "Threadwork", "Gota", "Banarasi", "Raw silk", "Tissue", "Organza", "Kundan", "Couture"];

function Head({ k, title, sub, center = false, light = false }: { k: string; title: React.ReactNode; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`head reveal ${center ? "center" : ""} ${light ? "light" : ""}`}>
      <p className="kicker">{k}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const proof = [
    { b: FACTS.boutiques, s: "Boutiques onboarded", count: true },
    { b: "Lahore", s: "Piloting now" },
    FACTS.brides && { b: FACTS.brides, s: "Brides have used the style tool", count: true },
  ].filter(Boolean) as { b: string; s: string; count?: boolean }[];

  const traction = [
    `${FACTS.boutiques} boutiques`,
    FACTS.brides && `${FACTS.brides} brides`,
    FACTS.introductions && `${FACTS.introductions} introductions`,
    FACTS.orders && `${FACTS.orders} orders`,
  ].filter(Boolean).join(", ");

  const investor = [
    { t: "Problem", d: "Brides and boutiques still find each other mostly through referrals." },
    FACTS.market && { t: "Market", d: FACTS.market },
    { t: "Traction", d: traction },
    { t: "Revenue", d: "Commission on orders, plus optional boutique subscriptions." },
    FACTS.raising && { t: "Raising", d: FACTS.raising },
  ].filter(Boolean) as { t: string; d: string }[];

  return (
    <>
      <Effects />
      <Nav brand={BRAND} calcUrl={CALC_URL} />

      {/* 1. TOP OF PAGE */}
      <section className="hero" id="top">
        <div className="grid-bg" aria-hidden />
        <div className="blob b1" /><div className="blob b2" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow reveal">Bridal-tech · Lahore, Pakistan</p>
            <h1 className="reveal d1">Find the right bridal boutique for your <em>budget, style and date.</em></h1>
            <p className="hero-sub reveal d2">{BRAND} matches brides in Lahore with boutiques and designers who suit them.</p>
            <div className="hero-cta reveal d3">
              <a className="btn btn-gold" href={CALC_URL}>Find my style <span aria-hidden>→</span></a>
              <a className="btn btn-ghost" href="#contact-boutique">List my boutique</a>
            </div>
            <a className="hero-link reveal d3" href="#investors">Investing in bridal-tech? See our plan <span aria-hidden>→</span></a>
          </div>
          <div className="hero-art reveal d2">
            {FACTS.heroImage
              ? <img className="hero-photo" src={FACTS.heroImage} alt="A Valorae bride in her bridal outfit" />
              : <Network />}
          </div>
        </div>
      </section>

      {/* 2. PROOF STRIP */}
      <section className="snapshot" aria-label="Where we are now">
        <div className="wrap"><div className="snap-grid proof reveal" style={{ gridTemplateColumns: `repeat(${proof.length}, 1fr)` }}>
          {proof.map((p) => (
            <div key={p.s}><b {...(p.count && /^\d+$/.test(p.b) ? { "data-count": p.b } : {})}>{p.b}</b><span>{p.s}</span></div>
          ))}
        </div></div>
      </section>

      {/* 3. FOR BRIDES */}
      <section className="brides" id="brides">
        <div className="wrap">
          <Head k="For brides" title={<>Less searching. <em>Better matches.</em></>} />
          <ol className="steps">
            <li className="ps reveal"><span className="step-n">1</span><h3>Find your style</h3><p>Enter your measurements and events to see what suits your shape and skin tone.</p></li>
            <li className="ps reveal d1"><span className="step-n">2</span><h3>Tell us what you need</h3><p>Share your budget, style and wedding date.</p></li>
            <li className="ps reveal d2"><span className="step-n">3</span><h3>Meet your matches</h3><p>We introduce you to boutiques that fit.</p></li>
          </ol>
          <div className="sec-foot reveal">
            <p className="privacy"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg> Your photo is analysed on your own device and never uploaded.</p>
            <a className="btn btn-dark" href={CALC_URL}>Find my style <span aria-hidden>→</span></a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="track">{[...CRAFTS, ...CRAFTS].map((w, i) => <span key={i}>{w}<i>✦</i></span>)}</div>
      </div>

      {/* 4. FOR BOUTIQUES */}
      <section className="boutiques" id="boutiques">
        <div className="wrap">
          <Head k="For boutiques" title={<>Meet brides who already fit <em>what you make.</em></>} />
          <div className="ps-grid">
            <article className="ps reveal"><span className="tag">Relevant enquiries</span><h3>Know her before she walks in</h3><p>You see her budget, style and date first.</p></article>
            <article className="ps reveal d1"><span className="tag">Pay when you earn</span><h3>5–10% on the advance</h3><p>Commission on the advance, not the full order.</p></article>
            <article className="ps solution reveal d2"><span className="tag">Start with a pilot</span><h3>Try it for 90 days</h3><p>Then move to a 12-month partnership.</p></article>
          </div>
          {FACTS.boutiqueQuote && (
            <figure className="quote reveal">
              <blockquote>&ldquo;{FACTS.boutiqueQuote}&rdquo;</blockquote>
              {FACTS.boutiqueQuoteBy && <figcaption>— {FACTS.boutiqueQuoteBy}</figcaption>}
            </figure>
          )}
          <div className="sec-foot reveal">
            <a className="btn btn-dark" href="#contact-boutique">List my boutique <span aria-hidden>→</span></a>
            {WHATSAPP_URL && <a className="btn btn-line" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Ask on WhatsApp</a>}
          </div>
        </div>
      </section>

      {/* 5. FOR INVESTORS */}
      <section className="impact investors" id="investors">
        <div className="wrap">
          <Head k="For investors" light title={<>Bringing Pakistan&apos;s bridal market online, <em>starting in Lahore.</em></>} />
          <dl className="inv-list reveal">
            {investor.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}
          </dl>
          <p className="roadmap reveal">Next: designers, fabric suppliers and artisans.</p>
          <div className="reveal"><a className="btn btn-gold" href="#contact-investor">Request the pitch deck <span aria-hidden>→</span></a></div>
        </div>
      </section>

      {/* 6. FOUNDER */}
      <section className="team" id="about">
        <div className="wrap">
          <Head k="About" title={<>Why I started <em>{BRAND}.</em></>} />
          <article className="founder reveal">
            {FACTS.founderPhoto
              ? <img className="avatar" src={FACTS.founderPhoto} alt={FOUNDER.name} />
              : <div className="avatar" aria-hidden>{FOUNDER.initials}</div>}
            <div>
              <h3>{FOUNDER.name}</h3>
              <p className="role">{FOUNDER.role}</p>
              <p>{FACTS.founderStory || `${FOUNDER.name} leads ${BRAND}'s vision, product and boutique partnerships, building a simpler way for brides in Lahore to find the boutiques that suit them.`}</p>
            </div>
          </article>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section className="contact" id="contact">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker light">Contact</p>
            <h2>How can we <em>help?</em></h2>
            <p className="sub light">Choose who you are and send us a message. It goes straight to our team.{FACTS.replyTime && ` We reply within ${FACTS.replyTime}.`}</p>
            <ul className="contact-list">
              {CONTACT_EMAIL && <li><span>Email</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
              {WHATSAPP_URL && <li><span>WhatsApp</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message us</a></li>}
              <li><span>Instagram</span><a href={IG_URL} target="_blank" rel="noreferrer">@{HANDLE}</a></li>
              <li><span>Based in</span>Lahore, Pakistan</li>
            </ul>
          </div>
          <div className="reveal d1"><Enquiry api="/api/enquiry" /></div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <div className="logo">{BRAND}</div>
            <p>The right bridal boutique for your budget, style and date.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#brides">For brides</a>
            <a href="#boutiques">For boutiques</a>
            <a href="#investors">Investors</a>
            <a href={CALC_URL}>Find my style</a>
            <a href={IG_URL} target="_blank" rel="noreferrer">Instagram</a>
            <a href={`${CALC_URL}/privacy`}>Privacy</a>
          </nav>
        </div>
        <p className="copy">© {new Date().getFullYear()} {BRAND} · Lahore, Pakistan</p>
      </footer>
    </>
  );
}
