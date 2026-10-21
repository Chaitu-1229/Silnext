import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Activity,
  Cpu,
  Database,
  Menu,
  Send,
  X,
} from 'lucide-react';

const capabilities = [
  {
    title: 'Logic Design',
    description: 'We architect and implement high-performance, synthesis-ready RTL engineered for demanding PPA targets. Our design approach combines clean microarchitecture, reusable design practices, and implementation awareness to deliver robust, scalable, silicon-ready logic.',
  },
  {
    title: 'Design Verification',
    description: 'We drive verification with a verify-early, verify-completely mindset. Through advanced simulation, formal verification, assertions, and coverage-driven methodologies, we expose design risks early and build confidence in functionality and first-pass silicon success.',
  },
  {
    title: 'Synthesis & Design Optimization',
    description: 'We transform RTL into optimized gate-level implementations, balancing timing, power, and area across design constraints. Our methodology focuses on early PPA analysis, constraint quality, and systematic optimization.',
  },
  {
    title: 'Physical Design',
    description: 'We take designs from netlist to tape-out, covering floorplanning, power planning, placement, CTS, routing, optimization, and physical closure. Our implementation approach is driven by timing, congestion, power, signal integrity, and manufacturability.',
  },
  {
    title: 'Static Timing Analysis',
    description: 'We deliver comprehensive timing analysis and closure across MCMM scenarios, including setup, hold, clock integrity, variation, and signal-interaction effects.',
  },
  {
    title: 'Low-Power Design',
    description: 'We address power from architecture through implementation using power intent, clock and power gating, multi-voltage techniques, and leakage optimization.',
  },
  {
    title: 'DFT & Test Engineering',
    description: 'We integrate design-for-testability into the silicon flow, including scan, ATPG, test coverage, compression, and production-test optimization.',
  },
  {
    title: 'ECO & Design Closure',
    description: 'We execute functional, timing, and physical ECOs with precision, minimizing disruption while driving designs toward final closure.',
  },
  {
    title: 'Signoff & Physical Verification',
    description: 'We support final readiness through DRC, LVS, antenna, ERC, extraction, IR/EM, reliability, and signoff analysis, enabling a clean transition to manufacturing.',
  },
  {
    title: 'Silicon Validation',
    description: 'We support the transition from design to silicon through post-silicon validation, characterization, debug, and issue isolation, closing the loop between design intent and silicon behavior.',
  },
  {
    title: 'Semiconductor IP',
    description: 'We develop and integrate reusable, scalable semiconductor IP engineered for portability, verification, PPA efficiency, and SoC integration.',
  },
  {
    title: 'Design Automation',
    description: 'We build Tcl, Python, and flow-automation solutions that reduce repetitive effort, improve methodology consistency, accelerate analysis, and scale engineering execution.',
  },
];

const navMenus = {
  Solutions: {
    featured: ['Solutions for what’s next', 'Semiconductor design services', 'Automotive', 'Industrial IoT'],
    quick: ['Low-power systems', 'High-performance compute', 'Connectivity', 'Talk to our team'],
    special: ['Start-ups', 'Enterprise', 'Product teams'],
  },
  'IP Design & Development': {
    featured: ['IP Design & Development', 'Architecture exploration', 'RTL development', 'IP integration'],
    quick: ['Custom IP blocks', 'SoC-ready IP', 'Verification support', 'Talk to our team'],
    special: ['Processor IP', 'Interfaces', 'Platform IP'],
  },
  Technology: {
    featured: ['Explore our technology', 'ASIC / SoC Design', 'Analog & Mixed Signal', 'Verification'],
    quick: ['Architecture', 'Physical design', 'Silicon validation', 'Talk to our team'],
    special: ['Design services', 'Reusable IP', 'End-to-end engineering'],
  },
  About: {
    featured: ['SilNext Semiconductors', 'Company profile', 'Our approach', 'Our vision'],
    quick: ['Established 2026', 'Headquartered in Hyderabad', 'VLSI, ASIC / SoC, AI', 'Contact SilNext'],
    special: ['Our expertise', 'Our vision', 'Careers'],
  },
  Careers: {
    featured: ['Build what comes next', 'Engineering', 'Design', 'Operations'],
    quick: ['Open positions', 'Life at Silnext', 'Our teams', 'Meet us'],
    special: ['Students', 'Experienced hires', 'Get in touch'],
  },
};

function ContactPage() {
  const [submissionMessage, setSubmissionMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `SilNext enquiry: ${formData.get('interest')}`;
    const message = [
      `Name: ${formData.get('name')}`,
      `Company: ${formData.get('company')}`,
      `Work email: ${formData.get('email')}`,
      `Area of interest: ${formData.get('interest')}`,
      '',
      String(formData.get('message')),
    ].join('\n');

    window.location.href = `mailto:hello@silnext.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setSubmissionMessage('Your email app should open with a draft addressed to our team.');
  }

  return (
    <section className="contact-page" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="about-kicker">Contact SilNext</p>
        <h1 id="contact-title">Let’s build what comes next<span className="red-period">.</span></h1>
        <p>Tell us a little about your project. Our team will be in touch to discuss the right next step.</p>
        <a className="contact-email" href="mailto:hello@silnext.com">hello@silnext.com</a>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Full name
            <input autoComplete="name" name="name" required />
          </label>
          <label>
            Work email
            <input autoComplete="email" name="email" type="email" required />
          </label>
        </div>
        <div className="form-row">
          <label>
            Company
            <input autoComplete="organization" name="company" required />
          </label>
          <label>
            Area of interest
            <select name="interest" defaultValue="" required>
              <option value="" disabled>Select an area</option>
              <option>ASIC / SoC design</option>
              <option>Physical design</option>
              <option>Verification</option>
              <option>Semiconductor IP</option>
              <option>AI-focused silicon</option>
              <option>Other</option>
            </select>
          </label>
        </div>
        <label>
          How can we help?
          <textarea name="message" rows={5} required />
        </label>
        <div className="form-submit-row">
          <button className="button button-primary" type="submit">Prepare message <Send size={15} /></button>
          <p className="form-note" role="status">{submissionMessage || 'Submitting opens an email draft so you can review it before sending.'}</p>
        </div>
      </form>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<keyof typeof navMenus | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const capabilitiesScrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollCapabilities = (direction: number) => {
    if (!capabilitiesScrollerRef.current) return;
    capabilitiesScrollerRef.current.scrollBy({ left: direction * 420, behavior: 'smooth' });
  };

  useEffect(() => {
    function syncHashPage() {
      const hash = window.location.hash;
      setCurrentPage(hash === '#contact' ? 'contact' : 'home');
      setActiveMenu(null);
      setMenuOpen(false);
      requestAnimationFrame(() => {
        if (hash === '#contact' || hash === '#top') window.scrollTo({ top: 0 });
        else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    }

    window.addEventListener('hashchange', syncHashPage);
    return () => window.removeEventListener('hashchange', syncHashPage);
  }, []);

  const closeMenus = () => {
    setActiveMenu(null);
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">
      <header
        className={`site-header${activeMenu ? ' has-mega-menu' : ''}`}
        onMouseLeave={() => setActiveMenu(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setActiveMenu(null);
        }}
      >
        <a className="brand" href="#top" aria-label="Silnext home">
          <img className="brand-logo" src="/images/silnext logo.png" alt="SilNext" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {(Object.keys(navMenus) as Array<keyof typeof navMenus>).map((label) => (
            <a
              key={label}
              href={label === 'Technology' ? '#architecture' : label === 'About' ? '#about' : '#capabilities'}
              aria-haspopup="true"
              aria-expanded={activeMenu === label}
              onMouseEnter={() => setActiveMenu(label)}
              onFocus={() => setActiveMenu(label)}
              onClick={closeMenus}
            >
              {label}
            </a>
          ))}
          <a className="mobile-contact" href="#contact" onClick={closeMenus}>Contact</a>
        </nav>
        <a className="contact-link" href="#contact" onClick={closeMenus}>
          Contact
        </a>
        {activeMenu && (
          <div className="mega-menu" role="region" aria-label={`${activeMenu} menu`}>
            <div className="mega-featured">
              <span className="mega-eyebrow">{activeMenu}</span>
              {navMenus[activeMenu].featured.map((item, index) => (
                <a className={index === 0 ? 'mega-title' : 'mega-feature-link'} href={activeMenu === 'About' ? '#about' : index === 0 ? '#capabilities' : '#architecture'} key={item} onClick={closeMenus}>
                  {item}
                </a>
              ))}
            </div>
            <div className="mega-column">
              <span className="mega-eyebrow">Quick Links</span>
              {navMenus[activeMenu].quick.map((item) => (
                <a href={item.toLowerCase().includes('talk') || item.toLowerCase().includes('contact') ? '#contact' : activeMenu === 'About' ? '#about' : '#architecture'} key={item} onClick={closeMenus}>{item}</a>
              ))}
            </div>
            <div className="mega-column">
              <span className="mega-eyebrow">Explore Silnext</span>
              {navMenus[activeMenu].special.map((item) => (
                <a href={item === 'Careers' ? '#careers' : activeMenu === 'About' ? '#about' : '#about'} key={item} onClick={closeMenus}>{item}</a>
              ))}
            </div>
          </div>
        )}
      </header>

      {currentPage === 'contact' ? <ContactPage /> : <>
      <section className="hero" id="top">
        <img
          className="hero-image"
          src="/images/silnext_hero_background_hd1.png"
          alt="Silnext processor on a circuit board"
        />
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span />Silicon for tomorrow and beyond</p>
          <h1>Engineering the silicon beyond tomorrow<span className="red-period">.</span></h1>
          <p className="hero-intro">
            Fabless semiconductor innovation for high-performance, power-efficient, connected systems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#capabilities">Explore Solutions</a>
            <a className="button button-outline" href="#architecture">Our Technology</a>
          </div>
          <div className="hero-proof" aria-label="Our focus">
            <span>High performance</span>
            <span>Lower power</span>
            <span>A more connected world</span>
          </div>
        </div>
        <p className="hero-side-note">Smaller<br />Faster<br />Greener<br />Brighter<br />Together</p>
      </section>

      <section className="engineering-section" id="capabilities" aria-labelledby="capabilities-title">
        <div className="engineering-intro">
          <div>
            <p className="about-kicker">Core Engineering Capabilities</p>
            <h2 id="capabilities-title">Engineering Silicon.<br />Delivering Certainty<span className="red-period">.</span></h2>
          </div>
          <div className="engineering-lead">
            <p>At SilNext, we are not simply an engineering capacity provider. We are a silicon engineering partner built to take ownership of complex design challenges and drive them toward predictable closure.</p>
            <p>From RTL and verification to physical implementation, signoff, and silicon validation, we connect the disciplines that determine whether a chip meets its performance, power, area, quality, and time-to-market objectives.</p>
            <p>Our advantage comes from combining deep semiconductor expertise, execution discipline, design automation, and end-to-end accountability. We engage where engineering complexity is highest, bring clarity to critical design decisions, and drive programs from specification to production with measurable outcomes.</p>
          </div>
        </div>
        <div className="engineering-scroller-wrap">
          <button type="button" className="engineering-scroll-button engineering-scroll-button-left" aria-label="Scroll capabilities left" onClick={() => scrollCapabilities(-1)}>
            ‹
          </button>
          <div className="engineering-capabilities" ref={capabilitiesScrollerRef}>
            {capabilities.map(({ title, description }, index) => (
              <article className="engineering-capability" key={title}>
                <span className="engineering-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <button type="button" className="engineering-scroll-button engineering-scroll-button-right" aria-label="Scroll capabilities right" onClick={() => scrollCapabilities(1)}>
            ›
          </button>
        </div>
      </section>

      <section className="architecture" id="architecture" aria-labelledby="architecture-title">
        <img
          className="wafer-image"
          src="/images/silnext%202nd%20image.png"
          alt="Silnext semiconductor wafer image"
        />
        <div className="architecture-shade" aria-hidden="true" />
        <p className="architecture-note">Real problems.<br />Real silicon.<br />A brighter tomorrow.</p>
        <div className="architecture-content">
          <p className="eyebrow eyebrow-light">Built from the ground up</p>
          <h2 id="architecture-title">From architecture to silicon<span className="red-period">.</span></h2>
          <p>End-to-end semiconductor expertise for a smarter, more connected world.</p>
          <div className="architecture-details">
            <span><Cpu size={21} />ASIC / SoC Design<small>Performance at scale</small></span>
            <span><Activity size={21} />Analog & Mixed Signal<small>Real-world intelligence</small></span>
            <span><Database size={21} />Verification & Physical Design<small>Quality that ships</small></span>
            <a className="button button-dark" href="#contact">Our Capabilities</a>
          </div>
        </div>
      </section>

      <section className="advantage-section" aria-labelledby="advantage-title">
        <p className="advantage-kicker">The SilNext Advantage</p>
        <h2 id="advantage-title">Deep expertise. End-to-end ownership.<br />Disciplined execution. Measurable silicon outcomes.</h2>
        <p className="advantage-close">We don’t just design chips. <span>We engineer them for closure.</span></p>
        <p className="advantage-caption">Technology for Tomorrow</p>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="about-heading">
          <p className="about-kicker">About <span className="about-kicker-brand">SilNext</span></p>
          <h2 id="about-title">SilNext Semiconductors Private Limited</h2>
          <p className="about-location">Hyderabad, India <span /> Established September 2026</p>
        </div>
        <div className="about-copy">
          <p>SilNext Semiconductors Private Limited, established in September 2026 and headquartered in Hyderabad, India, is focused on advancing VLSI, ASIC/SoC, and Artificial Intelligence.</p>
          <p>Built on strong engineering fundamentals and disciplined execution, SilNext brings expertise across the silicon development lifecycle, including digital design, physical design, verification, timing, power optimization, semiconductor IP, and AI-focused silicon solutions.</p>
          <p>As computing architectures evolve and silicon complexity continues to increase, we focus on delivering high-performance, power-efficient, scalable, and reliable solutions that address demanding requirements across the semiconductor industry.</p>
          <p>Our approach combines technical depth, precision, automation, and execution discipline. We work with customers to solve complex design challenges, accelerate development cycles, and deliver quality silicon within demanding performance, power, area, and time-to-market constraints.</p>
          <p>SilNext has a long-term vision to build a globally competitive semiconductor organization with deep intellectual capabilities, scalable infrastructure, and strong partnerships across the semiconductor ecosystem.</p>
          <p>We are committed to developing the expertise, infrastructure, and execution strength required to contribute meaningfully to the next generation of computing.</p>
          <p className="about-caption">Technology for Tomorrow</p>
        </div>
      </section>
      </>}

      <footer className="site-footer" id="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top" aria-label="Silnext home">
            <img className="brand-logo footer-brand-logo" src="/images/silnext logo.png" alt="SilNext" />
          </a>
          <span className="footer-divider" />
          <span className="footer-tagline">Technology for Tomorrow</span>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#capabilities">Solutions</a>
            <a href="#capabilities">IP Design &amp; Development</a>
            <a href="#architecture">Technology</a>
            <a href="#about">About</a>
            <a href="#careers" id="careers">Careers</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Silnext. All rights reserved.</span>
          <span>Imagery via Unsplash</span>
          <span className="footer-motto"><i />Engineering a smarter tomorrow.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
