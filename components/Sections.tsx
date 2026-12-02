import Image from "next/image";
import {
  site,
  img,
  services,
  artist,
  artistWork,
  standards,
  processSteps,
  aftercareTips,
  faqs,
  aftercareSteps,
  nav,
} from "@/lib/content";
import { Icon } from "./Icon";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <Image src={img.hero.src} alt={img.hero.alt} fill priority sizes="100vw" className="cover" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="eyebrow">Premium Tattoo &amp; Piercing Studio — Pune, India</p>
        <h1 id="hero-title">Mamba Tattoos</h1>
        <p className="hero-sub">The Art of Ink. The Beauty of Expression.</p>
        <p className="hero-meta">Premium Tattoo &amp; Piercing Studio | Pune, India</p>
        <div className="actions">
          <a className="btn btn-primary" href="#portfolio">
            Explore Our Art
          </a>
          <a className="btn btn-ghost" href="#book">
            Book Your Session
          </a>
        </div>
      </div>
      <a href="#about" className="scroll-cue">
        <span>Scroll</span>
      </a>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container split">
        <div className="media tall">
          <Image src={img.about.src} alt={img.about.alt} width={img.about.w} height={img.about.h} sizes="(max-width: 900px) 100vw, 40vw" loading="lazy" />
        </div>
        <div className="copy">
          <p className="eyebrow">The Mamba Experience</p>
          <h2 id="about-title">More Than Just a Tattoo.</h2>
          <p>
            Every tattoo tells a story. At Mamba Tattoos, we believe in transforming personal ideas into meaningful artwork through creativity, precision and attention to detail.
          </p>
          <p>
            From the first sketch to the final line, every detail is considered — so the art you wear for life feels entirely, unmistakably yours.
          </p>
          <ol className="pillars">
            <li>
              <span>01</span> Bespoke
              <br />
              Artwork
            </li>
            <li>
              <span>02</span> Considered
              <br />
              Composition
            </li>
            <li>
              <span>03</span> Precise
              <br />
              Execution
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Our Specialities</p>
          <h2 id="services-title">Crafted With Precision.</h2>
          <p className="lead">
            Every service begins with a conversation and ends with artwork made to last — designed, refined and tattooed with care.
          </p>
        </header>
        <ul className="cards">
          {services.map((s) => (
            <li key={s.n} className="card">
              <div className="card-media">
                <Image src={s.image.src} alt={s.image.alt} width={s.image.w} height={s.image.h} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" loading="lazy" />
              </div>
              <div className="card-body">
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="tag">{s.tag}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Artist() {
  return (
    <section id="artists" className="section artist" aria-labelledby="artist-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">The Artist</p>
          <h2 id="artist-title">The Artist. The Vision. The Craft.</h2>
          <p className="lead">A personal approach to every piece — the hand, the eye and the intent behind your ink.</p>
        </header>
        <div className="split">
          <div className="media tall">
            <Image src={img.artist.src} alt={img.artist.alt} width={img.artist.w} height={img.artist.h} sizes="(max-width: 900px) 100vw, 40vw" loading="lazy" />
          </div>
          <div className="copy">
            <p className="eyebrow">{artist.role}</p>
            <h3 className="artist-name">{artist.name}</h3>
            <p>{artist.bio}</p>
            <dl className="facts">
              <div>
                <dt>Experience</dt>
                <dd>{artist.experience}</dd>
              </div>
              <div>
                <dt>Specialisations</dt>
                <dd>{artist.specialisations}</dd>
              </div>
            </dl>
            <p>
              Every session is a collaboration: your concept, refined through honest guidance and precise craft until it feels completely your own.
            </p>
            <a className="btn btn-primary" href="#book">
              Book With Our Artist
            </a>
          </div>
        </div>
        <h3 className="mini-title">Selected Artwork</h3>
        <ul className="strip">
          {artistWork.map((a, i) => (
            <li key={i}>
              <Image src={a.src} alt={a.alt} width={a.w} height={a.h} sizes="(max-width: 700px) 50vw, 25vw" loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Standards() {
  return (
    <section className="section standards" aria-labelledby="standards-title">
      <div className="container split reverse">
        <div className="copy">
          <p className="eyebrow">Studio Standards</p>
          <h2 id="standards-title">Artistry With Responsibility.</h2>
          <p className="lead">Your comfort and confidence matter at every step of your tattoo experience.</p>
          <ul className="checks">
            {standards.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="media tall">
          <Image src={img.standards.src} alt={img.standards.alt} width={img.standards.w} height={img.standards.h} sizes="(max-width: 900px) 100vw, 40vw" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">The Tattoo Experience</p>
          <h2 id="process-title">Our Process.</h2>
          <p className="lead">Four considered steps, from the first idea to the day your ink settles into place.</p>
        </header>
        <ol className="steps four">
          {processSteps.map((p) => (
            <li key={p.n}>
              <span className="num">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Piercing() {
  return (
    <section id="piercing" className="section piercing" aria-labelledby="piercing-title">
      <div className="container split">
        <div className="media wide">
          <Image src={img.piercing.src} alt={img.piercing.alt} width={img.piercing.w} height={img.piercing.h} sizes="(max-width: 900px) 100vw, 50vw" loading="lazy" />
        </div>
        <div className="copy">
          <p className="eyebrow">Piercing Studio</p>
          <h2 id="piercing-title">Subtle Details. Bold Expression.</h2>
          <p className="lead">Professional body piercing with attention to detail, hygiene and individual style.</p>
          <p>From a first lobe to curated ear styling, every piercing is placed with precision and paired with quality jewellery.</p>
          <a className="btn btn-ghost" href="#services">
            Explore Piercing
          </a>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const placeholders = [
    "A verified client review from Google will appear in this space.",
    "Genuine feedback about a Mamba Tattoos session will show here.",
    "Your next review from the Google Business profile will live here.",
  ];
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Client Experiences</p>
          <h2 id="reviews-title">Trust Built Through Every Experience.</h2>
          <p className="lead">
            Verified client feedback from our Google Business profile will be featured here. In the meantime, you can read reviews directly on Google.
          </p>
          <p className="badges">
            <span>Google Reviews</span>
            <span>Verified feedback</span>
          </p>
          <a className="btn btn-ghost" href={site.maps} target="_blank" rel="noopener noreferrer">
            Read Reviews on Google
          </a>
        </header>
        <ul className="cards three">
          {placeholders.map((t, i) => (
            <li key={i} className="quote">
              <p>{t}</p>
              <footer>
                <strong>Client Name</strong> <span>Google review</span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AftercareSummary() {
  return (
    <section className="section aftercare-sum" aria-labelledby="aftercare-sum-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Tattoo Aftercare</p>
          <h2 id="aftercare-sum-title">Great Art Deserves Great Care.</h2>
          <p className="lead">
            Proper aftercare protects your artwork and helps your skin heal beautifully. Here are the essentials we share after every session.
          </p>
        </header>
        <ul className="steps four">
          {aftercareTips.map((t) => (
            <li key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="center">
          <a className="btn btn-ghost" href="#aftercare">
            View Aftercare Guide
          </a>
        </p>
        <p className="center muted">Aftercare questions? Contact the studio by phone or WhatsApp — we are happy to help.</p>

        <div className="faq" id="faq">
          <p className="eyebrow">Frequently Asked</p>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AftercareGuide() {
  return (
    <section id="aftercare" className="section aftercare" aria-labelledby="aftercare-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Aftercare</p>
          <h2 id="aftercare-title">Your Aftercare Guide.</h2>
          <p className="lead">A simple routine to help your new tattoo heal cleanly and stay sharp.</p>
        </header>
        <ol className="steps six">
          {aftercareSteps.map((s) => (
            <li key={s.n}>
              <span className="num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BookIntro() {
  return (
    <>
      <Image src={img.book.src} alt={img.book.alt} fill sizes="100vw" className="cover book-bg" loading="lazy" />
      <div className="book-shade" aria-hidden="true" />
      <div className="container section-head book-head">
        <p className="eyebrow">Book Your Session</p>
        <h2 id="book-title">Your Story. Your Skin. Your Art.</h2>
        <p className="lead">Ready to turn your idea into something permanent? Share your concept and we will guide you from consultation to ink.</p>
        <div className="actions center-actions">
          <a className="btn btn-primary" href="#book-form">
            Book an Appointment
          </a>
          <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}

export function Contact() {
  const a = site.address;
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container split">
        <div className="copy">
          <p className="eyebrow">Contact &amp; Location</p>
          <h2 id="contact-title">Visit the Studio.</h2>
          <p className="lead">Find us in Pune, or reach out directly — we are happy to answer questions before you book.</p>
          <address className="contact-list">
            <a href={site.maps} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" />
              <span>
                <b>Studio Address</b>
                {a.street}, {a.city}, {a.region} {a.postalCode}, {a.country}
              </span>
            </a>
            <a href={`tel:${site.phoneRaw}`}>
              <Icon name="phone" />
              <span>
                <b>Phone</b>
                {site.phone}
              </span>
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              <span>
                <b>WhatsApp</b>
                Chat with the studio
              </span>
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" />
              <span>
                <b>Instagram</b>
                {site.instagramHandle}
              </span>
            </a>
            <a href="#book">
              <Icon name="clock" />
              <span>
                <b>Opening Hours</b>
                {site.hours}
              </span>
            </a>
          </address>
        </div>
        <div className="map">
          <iframe
            title="Mamba Tattoos location map, Koregaon Park, Pune"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const a = site.address;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
        <a href="#top" className="logo">
          <span className="logo-wrap">
            <svg className="logo-diamond" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
              <rect x="5" y="0.5" width="6.36" height="6.36" transform="rotate(45 5 5)" fill="var(--accent)" />
            </svg>
            <span className="logo-name">{site.name}</span>
          </span>
          <span className="logo-tag">{site.tagline}</span>
        </a>
          <p className="muted">A premium tattoo and piercing studio in Pune, crafting art that speaks without words.</p>
          <p className="social">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Icon name="instagram" />
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
            <a href={`tel:${site.phoneRaw}`} aria-label="Call the studio">
              <Icon name="phone" />
            </a>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" aria-label="Google Maps">
              <Icon name="pin" />
            </a>
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="foot-title">Navigate</h2>
          <ul>
            {[...nav.slice(0, 3), { label: "Artists", href: "#artists" }, { label: "Aftercare", href: "#aftercare" }]
              .filter((v, i, arr) => arr.findIndex((x) => x.label === v.label) === i)
              .map((n) => (
                <li key={n.label}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
          </ul>
        </nav>
        <nav aria-label="Footer services">
          <h2 className="foot-title">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.n}>
                <a href={s.n === "06" ? "#piercing" : "#services"}>{s.n === "06" ? "Body Piercing" : s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="foot-title">Contact</h2>
          <p>
            {a.street}, {a.city},
            <br />
            {a.region} {a.postalCode}, {a.country}
          </p>
          <p>
            <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
            <br />
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp the studio
            </a>
          </p>
          <p className="muted">{site.hours}</p>
        </div>
      </div>
      <div className="container footer-accent-line" />
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} Mamba Tattoos. All rights reserved.</p>
        <p>Pune, India · The Art of Ink. The Beauty of Expression.</p>
      </div>
    </footer>
  );
}

export function StickyCta() {
  return (
    <div className="sticky-cta">
      <a className="btn btn-primary" href="#book">
        Book Now
      </a>
      <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
