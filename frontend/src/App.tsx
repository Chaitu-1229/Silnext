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
    title: 'Semiconductor IP Design',
    description: 'Silnext Design offers semiconductor intellectual property (IP) design and development services tailored to modern ASIC and SoC requirements. Our solutions focus on creating modular, scalable, and reusable IP architectures that support seamless integration into complex semiconductor systems. Our engineering approach addresses functionality, performance, power efficiency, and verification requirements throughout the IP development lifecycle.',
  },
  {
    title: 'RTL Design',
    description: 'Our RTL design services support the development of efficient and synthesizable digital hardware using Verilog, VHDL, and SystemVerilog. Silnext Design focuses on translating architectural specifications into robust RTL implementations while considering functionality, performance, power consumption, and silicon area. Our design methodology supports complex ASIC and SoC development environments.',
  },
  {
    title: 'Design Verification',
    description: 'Silnext Design provides comprehensive functional verification services to identify design issues early in the semiconductor development cycle. Using SystemVerilog, Universal Verification Methodology (UVM), assertions, and coverage-driven verification techniques, our approach focuses on improving verification completeness and reducing the risk of costly design revisions.',
  },
  {
    title: 'Logic Synthesis',
    description: 'Our logic synthesis services focus on transforming RTL designs into technology-mapped gate-level netlists while meeting power, performance, and area objectives. Silnext Design supports synthesis constraint development, logic optimisation, and implementation readiness to establish a strong foundation for downstream physical design.',
  },
  {
    title: 'LEC & Low Power Design',
    description: 'Silnext Design supports Logical Equivalence Checking (LEC) and low-power design methodologies to ensure functional consistency across design transformations while improving energy efficiency. Our services address equivalence verification, power intent development, and low-power implementation techniques for modern power-sensitive semiconductor applications.',
  },
  {
    title: 'Design for Testability (DFT)',
    description: 'Silnext Design provides Design for Testability (DFT) engineering services focused on improving semiconductor test coverage, manufacturing test efficiency, and defect detection. Our DFT capabilities support the integration of structured test methodologies into ASIC and SoC designs, helping improve manufacturing readiness and test accessibility.',
  },
  {
    title: 'Physical Design',
    description: 'Our digital physical design services cover the complete RTL-to-GDSII implementation process, transforming synthesised netlists into optimised physical layouts. Silnext Design focuses on achieving power, performance, and area targets through efficient floorplanning, placement, clock tree synthesis, routing, and physical optimisation.',
  },
  {
    title: 'Static Timing Analysis (STA)',
    description: 'Silnext Design provides Static Timing Analysis services to verify design timing requirements across different process, voltage, and temperature conditions. Our STA methodology focuses on identifying critical timing paths, resolving setup and hold violations, and supporting timing closure for complex digital semiconductor designs.',
  },
  {
    title: 'Timing ECO & Sign-off',
    description: 'Silnext Design supports timing Engineering Change Orders (ECOs) and sign-off activities to address final-stage timing, power, and implementation challenges. Our engineering approach focuses on targeted design modifications that minimise disruption to existing implementations while maintaining design integrity and sign-off readiness.',
  },
  {
    title: 'Physical Verification',
    description: 'Silnext Design provides physical verification services to assess semiconductor layouts against foundry design rules and intended circuit connectivity. Our verification capabilities support the identification and resolution of layout violations, contributing to physical correctness, manufacturing readiness, and successful tape-out.',
  },
  {
    title: 'Post-Silicon Validation',
    description: 'Silnext Design supports post-silicon validation activities to evaluate fabricated semiconductor devices against functional, performance, and electrical specifications. Our validation approach focuses on identifying silicon-level issues, supporting hardware bring-up, and analysing device behaviour under actual operating conditions.',
  },
  {
    title: 'Analog Circuit Design',
    description: 'Silnext Design provides analog circuit design services focused on developing robust, high-performance transistor-level circuits for semiconductor applications. Our design approach incorporates circuit simulation, noise analysis, device matching, and process variation considerations to achieve reliable electrical performance across operating conditions.',
  },
  {
    title: 'Analog Layout Design',
    description: 'Our analog layout design services focus on creating accurate, manufacturing-ready physical layouts for custom analog and mixed-signal circuits. Silnext Design emphasises device matching, parasitic awareness, signal integrity, and layout-dependent effects to preserve circuit performance during physical implementation.',
  },
  {
    title: 'Analog & Mixed-Signal Design',
    description: 'Silnext Design provides analog and mixed-signal engineering services supporting the integration of analog functionality with digital processing and control systems. Our approach addresses mixed-signal architecture, interface integration, simulation, and verification to support reliable operation across analog and digital domains.',
  },
  {
    title: 'Design Automation & EDA Solutions',
    description: 'Silnext Design provides customised design automation and Electronic Design Automation (EDA) solutions to simplify semiconductor development processes and improve engineering efficiency. Through scripting, workflow integration, automated reporting, and design-flow optimisation, our solutions aim to reduce manual effort and enhance consistency across the semiconductor design lifecycle.',
  },
];

const solutionsServices = [
  'Semiconductor IP Design',
  'RTL Design',
  'Design Verification',
  'Logic Synthesis',
  'LEC & Low Power Design',
  'Design for Testability (DFT)',
  'Physical Design',
  'Static Timing Analysis (STA)',
  'Timing ECO & Sign-off',
  'Physical Verification',
  'Post-Silicon Validation',
  'Analog Circuit Design',
  'Analog Layout Design',
  'Analog & Mixed-Signal Design',
  'Design Automation & EDA Solutions',
];

const navMenus = {
  Solutions: {
    featured: ['Solutions for what’s next', 'Semiconductor design services'],
    quick: [],
  },
  'IP Design & Development': {
    featured: ['IP Design & Development', 'Architecture exploration', 'RTL development', 'IP integration'],
    quick: ['Custom IP blocks', 'SoC-ready IP', 'Verification support'],
  },
  Technology: {
    featured: ['Explore our technology', 'ASIC / SoC Design', 'Analog & Mixed Signal', 'Verification'],
    quick: ['Architecture', 'Physical design', 'Silicon validation', 'Talk to our team'],
  },
  About: {
    featured: ['SilNext Semiconductors', 'Company profile', 'Our approach', 'Our vision', 'Blocks'],
    quick: ['Established 2026', 'Headquartered in Hyderabad', 'VLSI, ASIC / SoC, AI', 'Contact SilNext'],
  },
  Careers: {
    featured: ['Build what comes next', 'Engineering', 'Operations'],
    quick: ['Open positions', 'Life at Silnext', 'Our teams', 'Meet us'],
  },
};

const visionHighlights = [
  {
    title: 'A globally competitive semiconductor organization',
    description: 'SilNext aims to build deep intellectual capability, scalable infrastructure, and strong partnerships across the semiconductor ecosystem.',
  },
  {
    title: 'Engineering across the silicon lifecycle',
    description: 'The company brings together design, verification, physical implementation, validation, and automation to support complex silicon programs.',
  },
  {
    title: 'High-performance, power-efficient silicon',
    description: 'SilNext focuses on scalable and reliable solutions that meet demanding performance, power, area, and time-to-market requirements.',
  },
];

function ContactPage() {
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const form = event.currentTarget;
    const apiUrl = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:4000' : '');
    setIsSubmitting(true);
    setSubmissionMessage('');

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company'),
          interest: formData.get('interest'),
          message: formData.get('message'),
        }),
      });

      if (!response.ok) {
        const result: { error?: string } = await response.json();
        throw new Error(result.error || 'We could not send your message. Please try again.');
      }

      setSubmissionMessage('Thanks—your message has been sent.');
      form.reset();
    } catch (error) {
      setSubmissionMessage(
        error instanceof Error ? error.message : 'We could not send your message. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact-page" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="about-kicker">Contact SilNext</p>
        <h1 id="contact-title">Let’s build what comes next<span className="red-period">.</span></h1>
        <p>Tell us a little about your project. Our team will be in touch to discuss the right next step.</p>
        <a className="contact-email" href="mailto:hello@silnextdesign.com">hello@silnextdesign.com</a>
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
              <option>Physical design &amp; Signoff</option>
              <option>Analog Design</option>
              <option>Analog layout</option>
              <option>Design verification</option>
              <option>Analog &amp; mixed signal design</option>
              <option>HR &amp; Operations</option>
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
          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send message'} <Send size={15} />
          </button>
          <p className="form-note" role="status">
            {submissionMessage || 'Your message will be sent directly to our team.'}
          </p>
        </div>
      </form>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<keyof typeof navMenus | null>(null);
  const [activeSolutionService, setActiveSolutionService] = useState<string | null>(null);
  const [selectedSolutionService, setSelectedSolutionService] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const capabilitiesScrollerRef = useRef<HTMLDivElement | null>(null);
  const hideSolutionPanelTimeout = useRef<number | null>(null);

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
    syncHashPage();
    return () => window.removeEventListener('hashchange', syncHashPage);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  const closeMenus = () => {
    if (hideSolutionPanelTimeout.current) {
      window.clearTimeout(hideSolutionPanelTimeout.current);
      hideSolutionPanelTimeout.current = null;
    }
    setActiveMenu(null);
    setActiveSolutionService(null);
    setMenuOpen(false);
  };

  const handleSolutionSelect = (item: string) => {
    setSelectedSolutionService(item);
    setActiveSolutionService(item);
  };

  const scheduleSolutionHide = () => {
    if (hideSolutionPanelTimeout.current) {
      window.clearTimeout(hideSolutionPanelTimeout.current);
    }
    hideSolutionPanelTimeout.current = window.setTimeout(() => {
      setActiveSolutionService(null);
    }, 160);
  };

  return (
    <main className="site-shell">
      <header
        className={`site-header${activeMenu ? ' has-mega-menu' : ''}`}
        onMouseLeave={() => {
          if (hideSolutionPanelTimeout.current) {
            window.clearTimeout(hideSolutionPanelTimeout.current);
          }
          setActiveMenu(null);
          setActiveSolutionService(null);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            if (hideSolutionPanelTimeout.current) {
              window.clearTimeout(hideSolutionPanelTimeout.current);
            }
            setActiveMenu(null);
            setActiveSolutionService(null);
          }
        }}
      >
        <a className="brand" href="/" aria-label="Silnext home">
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
          {(Object.keys(navMenus) as Array<keyof typeof navMenus>)
            .filter((label) => label !== 'Technology')
            .map((label) => (
              <a
                key={label}
                href={label === 'About' ? '#about' : '#capabilities'}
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
              {navMenus[activeMenu].featured.map((item, index) => {
                const isServiceItem = activeMenu === 'Solutions' && item === 'Semiconductor design services';
                const target = activeMenu === 'About'
                  ? item === 'Our approach'
                    ? '#engineering-focus'
                    : item === 'Our vision'
                      ? '#capabilities'
                      : item === 'Blocks' ? '#company-vision' : '#about'
                  : index === 0 ? '#capabilities' : '#architecture';
                return (
                  <a
                    className={index === 0 ? 'mega-title' : 'mega-feature-link'}
                    href={target}
                    key={item}
                    onClick={closeMenus}
                    onMouseEnter={() => {
                      if (isServiceItem) {
                        if (hideSolutionPanelTimeout.current) {
                          window.clearTimeout(hideSolutionPanelTimeout.current);
                        }
                        setActiveSolutionService(item);
                      }
                    }}
                    onMouseLeave={() => isServiceItem && scheduleSolutionHide()}
                    onFocus={() => isServiceItem && setActiveSolutionService(item)}
                    onBlur={() => isServiceItem && scheduleSolutionHide()}
                  >
                    {item}
                  </a>
                );
              })}
            </div>
            {activeMenu === 'Solutions' && activeSolutionService === 'Semiconductor design services' && (
              <div
                className="mega-solutions-panel"
                onMouseEnter={() => {
                  if (hideSolutionPanelTimeout.current) {
                    window.clearTimeout(hideSolutionPanelTimeout.current);
                    hideSolutionPanelTimeout.current = null;
                  }
                }}
                onMouseLeave={() => scheduleSolutionHide()}
              >
                <span className="mega-eyebrow">Semiconductor design services</span>
                <div className="solutions-services" aria-label="Semiconductor design services">
                  {solutionsServices.map((item) => {
                    const isSelected = selectedSolutionService === item;
                    return (
                      <button
                        type="button"
                        key={item}
                        className={`service-select-item${isSelected ? ' is-selected' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => handleSolutionSelect(item)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {activeMenu !== 'Solutions' && activeMenu !== 'About' && (
              <div className="mega-column">
                <span className="mega-eyebrow">Quick Links</span>
                {navMenus[activeMenu].quick.map((item) => (
                  <a href={item.toLowerCase().includes('talk') || item.toLowerCase().includes('contact') ? '#contact' : '#architecture'} key={item} onClick={closeMenus}>{item}</a>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      {currentPage === 'contact' ? <ContactPage /> : <>
      <section className="hero" id="top">
        <video
          className="hero-image"
          autoPlay={!prefersReducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/silnext_hero_background_hd1.png"
          aria-hidden="true"
        >
          <source src="/videos/silnext-chip-final.mp4" type="video/mp4" />
        </video>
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
                {index === 0 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/semiconductor-ip-design.png"
                    alt="Semiconductor IP design and development"
                  />
                )}
                {index === 1 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/rtl-design.png"
                    alt="RTL design code, block diagram, and simulation waveform"
                  />
                )}
                {index === 2 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/design-verification.png"
                    alt="Design verification code, processor architecture, and simulation waveforms"
                  />
                )}
                {index === 3 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/logic-synthesis.png"
                    alt="Logic synthesis transforming RTL into a gate-level chip layout"
                  />
                )}
                {index === 4 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/lec-low-power.png"
                    alt="Logical equivalence checking and low-power semiconductor design"
                  />
                )}
                {index === 5 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/dft.png"
                    alt="Semiconductor chip under automated test probes"
                  />
                )}
                {index === 6 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/physical-design.png"
                    alt="Physical design chip layout and implementation routing"
                  />
                )}
                {index === 7 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/sta.png"
                    alt="Static timing waveforms and semiconductor chip layout"
                  />
                )}
                {index === 8 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/timing-eco-signoff-emir.png"
                    alt="Electromigration and IR-drop analysis on a semiconductor chip"
                  />
                )}
                {index === 9 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/physical-verification.png"
                    alt="Semiconductor layout undergoing physical verification"
                  />
                )}
                {index === 10 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/post-silicon-validation.png"
                    alt="Post-silicon validation testing a fabricated semiconductor device"
                  />
                )}
                {index === 11 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/analog-circuit-design.png"
                    alt="Analog circuit design schematic and semiconductor chip"
                  />
                )}
                {index === 12 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/analog-layout-design.png"
                    alt="Custom analog circuit layout and semiconductor wafer"
                  />
                )}
                {index === 13 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/analog-mixed-signal.png"
                    alt="Analog and mixed-signal circuit simulation and chip"
                  />
                )}
                {index === 14 && (
                  <img
                    className="engineering-capability-image"
                    src="/images/design-automation.png"
                    alt="Automated semiconductor design flow around a processor"
                  />
                )}
                {index > 14 && <span className="engineering-index">{String(index + 1).padStart(2, '0')}</span>}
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

      <section className="engineering-focus" id="engineering-focus" aria-labelledby="engineering-focus-title">
        <div className="engineering-focus-heading">
          <p className="about-kicker">Why SilNext Design?</p>
          <h2 id="engineering-focus-title">Engineering Excellence Across the Semiconductor Lifecycle</h2>
        </div>
        <div className="engineering-focus-content">
          <p>At Silnext Design, our mission is to support semiconductor innovation through precision engineering, efficient design methodologies, and a commitment to quality.</p>
          <p>Our multidisciplinary service portfolio connects front-end design, digital implementation, analog engineering, verification, validation, and automation to support the evolving requirements of the semiconductor industry.</p>
          <h3>Our Engineering Focus</h3>
          <div className="engineering-focus-list">
            <article>
              <h4>Comprehensive Design Capabilities</h4>
              <p>Supporting semiconductor development from RTL and custom circuit design through physical implementation, verification, and silicon validation.</p>
            </article>
            <article>
              <h4>Power, Performance &amp; Area Optimisation</h4>
              <p>Applying engineering methodologies focused on improving efficiency, performance, and silicon utilisation.</p>
            </article>
            <article>
              <h4>Design Quality &amp; Reliability</h4>
              <p>Emphasising rigorous verification, analysis, and design closure throughout the semiconductor development lifecycle.</p>
            </article>
            <article>
              <h4>Scalable Engineering Solutions</h4>
              <p>Supporting diverse semiconductor development requirements through flexible engineering workflows and reusable design methodologies.</p>
            </article>
            <article>
              <h4>Automation-Driven Efficiency</h4>
              <p>Improving engineering productivity through automated workflows, data analysis, and optimised EDA methodologies.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="vision-section" id="company-vision" aria-labelledby="company-vision-title">
        <div className="vision-section-heading">
          <p className="about-kicker">Blocks</p>
          <h2 id="company-vision-title">Building silicon capability for what comes next</h2>
          <p>Our long-term direction is shaped by strong engineering, purposeful innovation, and a commitment to reliable silicon.</p>
        </div>
        <div className="vision-card-grid">
          {visionHighlights.map(({ title, description }) => (
            <article className="vision-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      </>}

      <footer className="site-footer" id="site-footer">
        <div className="footer-content">
          <div className="footer-contact">
            <a className="footer-wordmark" href="#top" aria-label="SilNext home">
              <img src="/images/silnext-logo-footer.png" alt="SilNext" />
            </a>
            <p className="footer-tagline">From concept to silicon. Engineered for excellence.</p>
            <a className="footer-email" href="mailto:hello@silnextdesign.com">hello@silnextdesign.com</a>
          </div>
          <nav className="footer-column" aria-label="Useful links">
            <h2 className="footer-heading">Useful Links</h2>
            <a href="#top">Home</a>
            <a href="#about">About us</a>
            <a href="#capabilities">Services</a>
            <a href="#architecture">Technology</a>
            <a href="#contact">Contact</a>
          </nav>
          <nav className="footer-column" aria-label="Our services">
            <h2 className="footer-heading">Our Services</h2>
            <a href="#capabilities">Semiconductor IP Design</a>
            <a href="#capabilities">RTL Design &amp; Verification</a>
            <a href="#capabilities">Physical Design</a>
            <a href="#capabilities">Analog &amp; Mixed-Signal</a>
            <a href="#capabilities">Silicon Validation</a>
          </nav>
          <div className="footer-location">
            <h2 className="footer-heading">Our Locations</h2>
            <address className="footer-address">
              Level 6, N-Heights, Plot No 38, HITEC CITY, Phase 2, Gachibowli, Hyderabad, Telangana 500081
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Copyright{' '}
            <img className="footer-copyright-logo" src="/images/silnext-logo-footer.png" alt="SilNext" />
            {' '}All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
