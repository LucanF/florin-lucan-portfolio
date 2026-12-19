import Shell from "./Shell";
import ClipVideo from "./ClipVideo";
import ContactForm from "./ContactForm";
import SitesGrid from "./SitesGrid";
import { features, sites } from "./data";

const LINKEDIN = "https://www.linkedin.com/in/florin-lucan-a76139373/";
const GITHUB = "https://github.com/LucanF";
const REPO = "https://github.com/LucanF/florin-lucan-portfolio";
const QA_PRACTICE_URL = "https://qa-practice.vercel.app";
const QA_PRACTICE_REPO = "https://github.com/LucanF/qa-practice";
const API_SUITE = { total: 54, happy: 18, negative: 36 };

export default function Page() {
  return (
    <Shell>
      <div className="top-bar">
        <header className="top wrap">
        <a href="#top" className="mark">
          <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#131517" />
            <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="#323940" strokeWidth="1.5" />
            <path d="M22 14v36h22" fill="none" stroke="#c9d6e3" strokeWidth="7" strokeLinecap="square" />
          </svg>
          Florin Lucan
        </a>
        <nav aria-label="Main">
          <a href="#portfolio">Portfolio</a>
          <a href="#sites">Sites</a>
          <a href="#services">For agencies</a>
          <a href="#testing">Testing</a>
          <a href="#contact">Contact</a>
        </nav>
        </header>
      </div>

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
            <a className="btn" href="#portfolio">
              See the work
            </a>
          </div>
          <dl className="stats">
            <div>
              <dt>Live projects</dt>
              <dd>{features.length + sites.length}</dd>
            </div>
            <div>
              <dt>Sites for local businesses</dt>
              <dd>{sites.length}</dd>
            </div>
            <div>
              <dt>Years in QA</dt>
              <dd>10</dd>
            </div>
          </dl>
        </section>

        <section id="portfolio" className="wrap work" aria-labelledby="portfolio-h">
          <h2 id="portfolio-h">Portfolio: products and bigger builds</h2>
          <div className="features">
            {features.map((f, i) => (
              <article key={f.slug} className={`feature ${i % 2 ? "flip" : ""}`}>
                <div className="shot">
                  <ClipVideo slug={f.slug} label={`Highlights of ${f.name}`} />
                </div>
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
            <h2 id="sites-h">{sites.length} live sites for local businesses</h2>
            <p>
              Barbers, garages, pet shops, restaurants and a cake shop across Bucharest, Buzău, Târgoviște, Găești and
              Slobozia. Each one is built around the call or WhatsApp message the owner needs, and loads fast on a
              mid-range phone. Hover a site to watch it scroll, or open it live.
            </p>
          </div>
          <SitesGrid />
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
          <div className="testing-row">
            <div className="testing-copy">
              <h2 id="testing-h">Tested before it ships</h2>
              <p>
                This site has its own Playwright suite, and it runs on every push. It checks navigation, every project link and
                video, the contact form against a mocked mail service, a WCAG 2.1 AA scan with axe, keyboard focus and
                reduced motion, on desktop and on a phone.
                A separate job checks that all {features.length + sites.length} live projects still respond.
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
          </div>

          <div className="testing-row flip">
            <div className="testing-copy">
              <h3>API suite: happy path and negative tests</h3>
              <p>
                QA Practice ships with a sandbox REST API and {API_SUITE.total} API tests against it: {API_SUITE.happy} happy
                path checks and {API_SUITE.negative} negative ones. They cover authentication, expired and missing tokens,
                validation errors, boundary values, malformed JSON, wrong content types, conflicts, idempotency keys and one
                user reading another user&apos;s order.
              </p>
              <p>
                The same suite runs in CI with Vitest, over real HTTP with Playwright against the live API, exports as a
                Postman collection, and is open in the app for anyone to run.
              </p>
              <div className="actions">
                <a className="btn" href={`${QA_PRACTICE_REPO}/blob/main/content/api-lab/suite.json`} target="_blank" rel="noreferrer">
                  Read the API suite on GitHub
                </a>
                <a className="btn" href={`${QA_PRACTICE_URL}/#/api-lab`} target="_blank" rel="noreferrer">
                  Run it in the browser
                </a>
              </div>
            </div>
            <video
              className="testing-video"
              src="/media/qa-practice-api-suite.mp4"
              poster="/media/qa-practice-api-suite.jpg"
              width={1280}
              height={720}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="The QA Practice API suite running, with every negative test passing"
            />
          </div>
        </section>

        <section id="contact" className="wrap contact" aria-labelledby="contact-h">
          <div className="contact-intro">
            <h2 id="contact-h">Have a project that needs another pair of hands?</h2>
            <p>Send me the brief and the deadline, and I&apos;ll tell you what I can deliver and by when.</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="wrap foot">
        <p>Florin Lucan, front-end developer and QA engineer, Romania.</p>
        <nav aria-label="Elsewhere">
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
      </footer>
    </Shell>
  );
}
