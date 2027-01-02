import Image from "next/image";
import { getPortfolioData } from "../lib/api";
import ContactForm from "./components/ContactForm";
import TopBuilds from "./components/TopBuilds";
import NameParticles from "./components/NameParticles";

export const dynamic = "force-dynamic";

function SectionHead({ eyebrow, title, accent }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title} {accent ? <em>{accent}</em> : null}
      </h2>
      <span className="rule" aria-hidden="true" />
    </div>
  );
}

// Client Websites: Bags & Blush + perfume stores first; Essence Atelier is
// added if the API list does not carry it yet.
function featuredClients(clients) {
  const essence = {
    name: "Essence Atelier",
    sector: "Perfume Store · 12,000 products",
    url: "https://essence-atelier.vercel.app",
    live: true,
    image: "/stores/essence-atelier.jpg",
  };
  const bags = {
    name: "Bags & Blush",
    sector: "Fashion Store · 50,000 products",
    url: "https://bags-blush.vercel.app",
    live: true,
    image: "/stores/bags-blush.jpg",
  };
  const withEssence = clients.some((c) => c.name === essence.name) ? clients : [...clients, essence];
  const all = withEssence.some((c) => c.name === bags.name) ? withEssence : [...withEssence, bags];
  const first = ["Bags & Blush", "Essence Atelier", "Beauty House", "Fashion Flair"];
  return [
    ...first.map((n) => all.find((c) => c.name === n)).filter(Boolean),
    ...all.filter((c) => !first.includes(c.name)),
  ];
}


// SEO preview: purana naam server HTML se hi saaf (JS chhupana khatam)
function cleanText(t="") {
  return String(t)
    .replace(/M\. Faisal Fiaz is the founder of [^,]+, based in Lahore/g, "M. Faisal Fiaz is based in Lahore")
    .replace(/Founder — [^\n]+/g, "M. Faisal Fiaz")
    .replace(/github\.com\/faisaldigitalhub/g, "github.com/mfaisalfiaz");
}

export default async function Home() {
  const d = await getPortfolioData();
  const { profile, stats } = d;

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top">
          M. Faisal Fiaz
        </a>
        <nav className="main-nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#clients">Clients</a>
          <a href="#record">Record</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Briefing</a>
          <a href="#contact" className="nav-cta">
            Start a Project
          </a>
        </nav>
      </header>

      <main id="top">
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{profile.eyebrow}</p>
            <NameParticles />
            <ul className="hero-roles">
              <li>AI Agent Builder</li>
              <li>E-Commerce Store Developer</li>
              <li>WhatsApp Ordering Systems</li>
              <li>Generative AI &amp; Voice</li>
              <li>Ads, Videos &amp; Social Media</li>
            </ul>
            <p className="tagline">{profile.tagline}</p>
            <p className="hero-line">{profile.largestLine}</p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#work">
                See My Work
              </a>
              <a className="btn btn-ghost" href="#contact">
                Start a Project
              </a>
            </div>
            <p className="accepting">
              <span className="dot" aria-hidden="true" /> Accepting Projects
            </p>
          </div>
          <figure className="portrait-plate">
            <div className="portrait-frame">
              <Image
                src="/portrait-chest.png"
                alt="M. Faisal Fiaz"
                width={624}
                height={780}
                priority
              />
            </div>
            <figcaption>
              M. Faisal Fiaz
            </figcaption>
          </figure>
        </section>

        {/* ---------- STATS ---------- */}
        <section className="stats-strip" aria-label="The numbers">
          <div className="stat">
            <strong>{stats.liveStores}</strong>
            <span>live stores</span>
          </div>
          <div className="stat">
            <strong>{stats.productsAdded}</strong>
            <span>products added</span>
          </div>
          <div className="stat">
            <strong>{stats.largestStore.products}</strong>
            <span>products in largest store ({stats.largestStore.name})</span>
          </div>
        </section>

        {/* ---------- SERVICES MARQUEE ---------- */}
        <div className="services-marquee" aria-label="Services">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1 || undefined}>
                {d.pillars.flatMap((p) => p.chips).map((service) => (
                  <span className="marquee-item" key={`${copy}-${service}`}>
                    {service}
                    <span className="marquee-sep" aria-hidden="true">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- PILLARS ---------- */}
        <section className="section" id="work">
          <SectionHead eyebrow="What I Do" title="Four" accent="Pillars" />
          <div className="pillar-grid">
            {d.pillars.map((p) => (
              <article className="pillar-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
                <ul className="chip-list">
                  {p.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- CLIENT WEBSITES ---------- */}
        <section className="section" id="clients">
          <SectionHead eyebrow="Client Work" title="Client" accent="Websites" />
          <p className="section-intro">
            Live stores built by M. Faisal Fiaz — open any of them and check the work yourself.
          </p>
          <div className="client-scroll">
            <div className="client-list">
              {featuredClients(d.clientWebsites).slice(0, 3).map((c, i) => (
                <article className={i % 2 ? "client-row client-row--flip" : "client-row"} key={c.name}>
                  {false ? (
                    <span className="client-frame" />
                  ) : c.image ? (
                    <span className="client-thumb">
                      <Image src={c.image} alt={`${c.name} website homepage`} width={320} height={200} />
                    </span>
                  ) : null}
                  <div className="client-info">
                    <h3>{c.name}</h3>
                    <p>{c.sector}</p>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noreferrer">
                        Visit live site →
                      </a>
                    ) : c.live ? (
                      <span className="client-state">Live</span>
                    ) : (
                      <span className="client-state">Built — launching soon</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="archive-row">
            <a className="btn btn-ghost" href="/archive">
              View Archive
            </a>
          </div>
        </section>

        {/* ---------- TOP 15 ---------- */}
        <section className="section" id="record">
          <SectionHead eyebrow="The Record" title="Top 15 Live" accent="Builds" />
          <TopBuilds builds={d.topBuilds} />
        </section>

        {/* ---------- OPEN SOURCE ---------- */}
        <section className="section" id="open-source">
          <SectionHead eyebrow="Open Source" title="On" accent="GitHub" />
          <div className="work-grid three">
            <a className="work-card" href="https://github.com/mfaisalfiaz/website-affects-" target="_blank" rel="noreferrer">
              <span className="work-count">Website effects</span>
              <h3>Website Affects</h3>
              <span className="work-link">github.com/mfaisalfiaz/website-affects- →</span>
            </a>
          </div>
        </section>

        {/* ---------- PROCESS ---------- */}
        <section className="section" id="process">
          <SectionHead eyebrow="How We Work" title="Four" accent="Moves" />
          <div className="process-grid">
            {d.processSteps.map((s, i) => (
              <article className="process-card" key={s.step}>
                <span className="process-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.step}</h3>
                <p>{s.line}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- THE BRIEFING ---------- */}
        <section className="section briefing-section" id="briefing">
          <SectionHead eyebrow="About" title="The" accent="Briefing" />
          <p className="briefing-text">{cleanText(d.briefing)}</p>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="section" id="faq">
          <SectionHead eyebrow="Before You Ask" title="Straight" accent="Answers" />
          <div className="faq-list">
            {d.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- JOURNEY ---------- */}
        <section className="section" id="journey">
          <SectionHead eyebrow="Journey" title="The" accent="Record" />
          <ol className="journey-list">
            {d.record.map((r) => (
              <li key={r.title}>
                <h3>{cleanText(r.title)}</h3>
                <p>{cleanText(r.line)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section className="section contact-section" id="contact">
          <SectionHead eyebrow="Start Here" title="Closing" accent="Briefing" />
          <p className="section-note">
            Tell me what you sell and what this build must do. I reply by email with the next step.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <p className="wordmark">
            M. Faisal Fiaz
          </p>
          <p className="footer-tag">{profile.tagline}</p>
        </div>
        <nav className="social-row" aria-label="Social links">
          {d.socials.map((s) => (
            <a key={s.label} href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
        <p className="copyright">© MMXXVI M. Faisal Fiaz — All rights reserved.</p>
      </footer>
    </>
  );
}
