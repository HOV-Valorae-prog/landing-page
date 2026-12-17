import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Network from "@/components/Network";
import Enquiry from "@/components/Enquiry";
import { BRAND, CALC_URL, CONTACT_EMAIL, FACTS, HANDLE, IG_URL, REPLY_TIME, WHATSAPP, waLink } from "@/lib/site";

// Founder story: fill in to show "Why I started Valorae" with her own words.
const FOUNDER_STORY = [
  "Valorae was born out of a personal experience that revealed a much larger gap in Lahore’s bridal industry. During my own wedding preparations, I found how difficult it was to discover the right boutiques, navigate scattered options, and find businesses that genuinely understood my requirements. What should have been an exciting experience often became overwhelming, time-consuming, and frustrating.",
  "I realised that the problem wasn't a lack of talent or options, but a lack of connection between customers and the businesses that could serve them. With Valorae, I set out to bridge that gap by bringing structure, accessibility, and technology to bridal discovery, while creating greater visibility and opportunities for the businesses that make this industry what it is.",
];

function Head({ k, title, sub, light = false }: { k: string; title: React.ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className={`head reveal ${light ? "light" : ""}`}>
      <p className="kicker">{k}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const proof = [
    "Official partner: Naz Couture",
    `${FACTS.boutiques} boutiques onboarded`,
    "Piloting in Lahore",
    FACTS.brides ? `${FACTS.brides} brides have used the style tool` : "Free style tool live",
  ];
  const traction = [
    `${FACTS.boutiques} boutiques`,
    FACTS.brides && `${FACTS.brides} brides`,
    FACTS.introductions && `${FACTS.introductions} introductions`,
    FACTS.orders && `${FACTS.orders} orders`,
  ].filter(Boolean).join(", ");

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
            <p className="eyebrow reveal">Bridal matching · Lahore</p>
            <h1 className="reveal d1">Find the right bridal boutique for <em>your budget, style and date.</em></h1>
            <p className="hero-sub reveal d2">{BRAND} matches brides in Lahore with boutiques and designers who suit them.</p>
            <div className="hero-cta reveal d3">
              <a className="btn btn-gold" href={CALC_URL}>Find my style <span aria-hidden>→</span></a>
              <a className="btn btn-ghost" href="#contact" data-topic="Boutique">List my boutique</a>
            </div>
            <a className="hero-link reveal d3" href="#investors">Following bridal-tech? See our progress <span aria-hidden>→</span></a>
          </div>
          <div className="hero-art reveal d2"><Network /></div>
        </div>
      </section>

      {/* 2. PROOF STRIP */}
      <section className="proof" aria-label="Where we are">
        <div className="wrap">
          <ul className="proof-strip reveal">
            {proof.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </section>

      {/* 3. FOR BRIDES */}
      <section className="brides" id="brides">
        <div className="wrap">
          <Head k="For brides" title={<>Less searching. <em>Better matches.</em></>} />
          <ol className="steps">
            <li className="step tilt reveal">
              <span className="step-n">1</span>
              <h3>Find your style</h3>
              <p>Enter your measurements and events to see what suits your shape and skin tone.</p>
            </li>
            <li className="step tilt reveal d1">
              <span className="step-n">2</span>
              <h3>Tell us what you need</h3>
              <p>Share your budget, style and wedding date.</p>
            </li>
            <li className="step tilt reveal d2">
              <span className="step-n">3</span>
              <h3>Meet your matches</h3>
              <p>We introduce you to boutiques that fit.</p>
            </li>
          </ol>
          <div className="cta-row reveal">
            <a className="btn btn-dark" href={CALC_URL}>Find my style <span aria-hidden>→</span></a>
            <a className="text-link" href="#contact" data-topic="Bride">Share your budget &amp; date <span aria-hidden>→</span></a>
          </div>
          <p className="fine reveal">Your photo is analysed on your own device and never uploaded.</p>
        </div>
      </section>

      {/* 4. FOR BOUTIQUES */}
      <section className="boutiques" id="boutiques">
        <div className="wrap split">
          <div>
            <Head k="For boutiques" title={<>Meet brides who already fit <em>what you make.</em></>} />
            <div className="cta-row reveal">
              <a className="btn btn-dark" href="#contact" data-topic="Boutique">List my boutique <span aria-hidden>→</span></a>
              {WHATSAPP && <a className="btn btn-line" href={waLink("Hi Valorae, I own a boutique and would like to know more.")} target="_blank" rel="noreferrer">Ask on WhatsApp</a>}
            </div>
          </div>
          <ul className="benefits">
            <li className="benefit reveal">
              <b>Relevant enquiries</b>
              <p>You see her budget, style and date first.</p>
            </li>
            <li className="benefit reveal d1">
              <b>Pay when you earn</b>
              <p>5–10% commission on the advance, not the full order.</p>
            </li>
            <li className="benefit reveal d2">
              <b>Start with a pilot</b>
              <p>Try it for 90 days before a 12-month partnership.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 5. FOR INVESTORS */}
      <section className="investors" id="investors">
        <div className="wrap">
          <Head light k="For investors" title={<>Bringing Pakistan&apos;s bridal market online, <em>starting in Lahore.</em></>} />
          <dl className="facts reveal">
            <div><dt>Problem</dt><dd>Brides and boutiques still find each other mostly through referrals.</dd></div>
            {FACTS.market && <div><dt>Market</dt><dd>{FACTS.market}</dd></div>}
            <div><dt>Traction</dt><dd>Official partner Naz Couture; {traction}{FACTS.brides ? "" : "; free style tool live in pilot"}.</dd></div>
            <div><dt>Revenue</dt><dd>Commission on orders, plus optional boutique subscriptions.</dd></div>
            <div><dt>Next</dt><dd>Designers, fabric suppliers and artisans.</dd></div>
          </dl>
          <div className="reveal">
            <a className="btn btn-gold" href="#contact" data-topic="Investor" data-msg="I'd like to receive Valorae's pilot updates.">Follow our pilot <span aria-hidden>→</span></a>
            <p className="pilot-note">We&apos;re focused on our Lahore pilot. Leave your details and we&apos;ll share our progress as it happens.</p>
          </div>
        </div>
      </section>

      {/* 6. FOUNDER */}
      <section className="team" id="about">
        <div className="wrap">
          <article className="founder story reveal">
            <div className="avatar" aria-hidden>NI</div>
            <div>
              <p className="kicker">Why I started {BRAND}</p>
              {FOUNDER_STORY.map((para, i) => <p className="story-p" key={i}>{para}</p>)}
              <div className="sig">
                <h3>Namirah Islam</h3>
                <p className="role">Founder &amp; CEO, {BRAND}</p>
              </div>
            </div>
          </article>
          <article className="partner official tilt reveal d1">
            <div className="mono"><span>NC</span></div>
            <div>
              <span className="tag">Official partner</span>
              <h3>Naz Couture</h3>
              <p>Bridal couture house and {BRAND}&apos;s official boutique partner.</p>
              <a href="https://instagram.com/naz_couture_official" target="_blank" rel="noreferrer">@naz_couture_official</a>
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
            <ul className="contact-list">
              {CONTACT_EMAIL && <li><span>Email</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
              {WHATSAPP && <li><span>WhatsApp</span><a href={waLink("Hi Valorae")} target="_blank" rel="noreferrer">+{WHATSAPP}</a></li>}
              <li><span>Instagram</span><a href={IG_URL} target="_blank" rel="noreferrer">@{HANDLE}</a></li>
              <li><span>Based in</span>Lahore, Pakistan</li>
            </ul>
          </div>
          <div className="reveal d1"><Enquiry api="/api/enquiry" replyTime={REPLY_TIME} /></div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <div className="logo">{BRAND}</div>
            <p>Bridal matching for Lahore.</p>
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
