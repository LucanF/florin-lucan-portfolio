import Shell from "./Shell";
import { features, sites } from "./data";

const LINKEDIN = "https://www.linkedin.com/in/florin-lucan-a76139373/";
const GITHUB = "https://github.com/LucanF";
const REPO = "https://github.com/LucanF/florin-lucan-portfolio";

export default function Page() {
  return (
    <Shell>
      <header className="top wrap">
        <a href="#top" className="mark">
          Florin Lucan
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#sites">Sites</a>
          <a href="#services">For agencies</a>
          <a href="#testing">Testing</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <h1>I build the sites agencies sell.</h1>
          <p className="lede">
            Front-end developer in Romania, working in Next.js and TypeScript. Nearly ten years in QA came before the code,
            so what I hand over has already been clicked through on a laptop and a phone.
          </p>
          <div className="actions">
            <a className="btn primary" href={LINKEDIN} target="_blank" rel="noreferrer">
              Message me on LinkedIn
            </a>
            <a className="btn" href="#work">
              See the work
            </a>
          </div>
          <p className="fact">26 projects on this page, every one of them live.</p>
        </section>

        <section id="work" className="wrap work" aria-labelledby="work-h">
          <h2 id="work-h">Products and bigger builds</h2>
          <div className="features">
            {features.map((f, i) => (
              <article key={f.slug} className={`feature ${i % 2 ? "flip" : ""}`}>
                <a className="shot" href={f.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                  <img src={`/work/${f.slug}.jpg`} alt="" width={1200} height={750} loading="lazy" />
                </a>
                <div className="copy">
                  <h3>
                    <a href={f.url} target="_blank" rel="noreferrer">
                      {f.name}
                    </a>
                  </h3>
                  <p className="kind">{f.kind}</p>
                  <p className="summary">{f.summary}</p>
                  <p>{f.detail}</p>
                  <p className="stack">Built with {f.stack.join(", ")}.</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sites" className="wrap" aria-labelledby="sites-h">
          <div className="section-head">
            <h2 id="sites-h">Sites for local businesses</h2>
            <p>
              Barbers, garages, pet shops, restaurants and a cake shop across Bucharest, Buzău, Târgoviște, Găești and
              Slobozia. Each one is built around the call or WhatsApp message the owner needs, and loads fast on a
              mid-range phone.
            </p>
          </div>
          <ul className="grid">
            {sites.map((s) => (
              <li key={s.slug}>
                <a href={s.url} target="_blank" rel="noreferrer" className="tile">
                  <span className="thumb">
                    <img src={`/work/${s.slug}.jpg`} alt="" width={1200} height={750} loading="lazy" />
                  </span>
                  <span className="tile-name">{s.name}</span>
                  <span className="tile-meta">
                    {s.kind}, {s.city}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="wrap services" aria-labelledby="services-h">
          <h2 id="services-h">What I take on for agencies</h2>
          <dl>
            <div>
              <dt>Design to code</dt>
              <dd>Your Figma file or brief, built in Next.js, Astro or plain HTML, matched to the pixel where it matters.</dd>
            </div>
            <div>
              <dt>Small-business sites at volume</dt>
              <dd>Landing pages and five-page sites with clear calls to action, local SEO basics and fast phone loads.</dd>
            </div>
            <div>
              <dt>Booking, accounts and admin</dt>
              <dd>Calendars, sign-in, email confirmations and the admin screens your client uses every day.</dd>
            </div>
            <div>
              <dt>Accessibility</dt>
              <dd>Audits and fixes toward WCAG 2.1 AA: keyboard paths, screen reader labels, contrast and focus.</dd>
            </div>
            <div>
              <dt>QA before handoff</dt>
              <dd>Cross-browser and phone checks, written test cases on request, and bugs found by me instead of your client.</dd>
            </div>
            <div>
              <dt>White-label</dt>
              <dd>Your agency&apos;s name on the work. I speak Romanian and English.</dd>
            </div>
          </dl>
        </section>

        <section id="testing" className="wrap testing" aria-labelledby="testing-h">
          <div className="testing-copy">
            <h2 id="testing-h">Tested before it ships</h2>
            <p>
              This site has its own Playwright suite, and it runs on every push. It checks navigation, every project link
              and screenshot, a WCAG 2.1 AA scan with axe, keyboard focus and reduced motion, on desktop and on a phone.
              A separate job checks that all 26 live projects still respond.
            </p>
            <p>The recording is the suite&apos;s own walkthrough, with each check ticking off as it passes.</p>
            <a className="btn" href={REPO} target="_blank" rel="noreferrer">
              Read the test suite on GitHub
            </a>
          </div>
          <video
            className="testing-video"
            src="/media/playwright-tour.mp4"
            poster="/media/playwright-tour.jpg"
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Recorded Playwright run walking through this portfolio"
          />
        </section>

        <section id="contact" className="wrap contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Have a project that needs another pair of hands?</h2>
          <p>Send me the brief and the deadline, and I&apos;ll tell you what I can deliver and by when.</p>
          <div className="actions">
            <a className="btn primary" href={LINKEDIN} target="_blank" rel="noreferrer">
              Message me on LinkedIn
            </a>
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer">
              Code on GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <p>Florin Lucan, front-end developer, Romania.</p>
      </footer>
    </Shell>
  );
}
