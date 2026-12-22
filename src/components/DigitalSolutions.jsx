
import React, { useState } from "react";
import "../css/DigitalSolutions.css";

const PHONE = "+919356214544";
const PHONE_LABEL = "+91 93562 14544";

// WhatsApp number with country code, without the + sign.
const WHATSAPP_NUMBER = "919356214544";

// Prefill a service-specific WhatsApp message.
// The visitor reviews the message and chooses whether to send it.
const whatsappLink = (subject) => {
  const message = `Hello MindSpark Digital Solutions! I am interested in ${subject}. Could you please share more information, pricing, and next steps?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const iconPaths = {
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  arrowUp: <><path d="m7 17 10-10" /><path d="M9 7h8v8" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.7 2.5 4 5.5 4 9s-1.3 6.5-4 9M12 3c-2.7 2.5-4 5.5-4 9s1.3 6.5 4 9" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  users: <><path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7V2Z" />,
  chart: <><path d="M3 3v18h18" /><path d="m7 16 4-5 3 2 5-7" /></>,
  book: <><path d="M12 6c-2-2-5-3-9-2v15c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Z" /><path d="M12 6v15" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z" /></>,
  school: <><path d="m3 10 9-7 9 7v11H3V10Z" /><path d="M9 21v-8h6v8M8 9h.01M16 9h.01" /></>,
  shield: <><path d="m12 2 9 4v6c0 5-3 8-9 10-6-2-9-5-9-10V6l9-4Z" /><path d="m8 12 3 3 5-6" /></>,
  headset: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><rect x="2" y="12" width="4" height="7" rx="2" /><rect x="18" y="12" width="4" height="7" rx="2" /><path d="M20 19c0 2-2 3-5 3h-2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
  monitor: <><rect x="2" y="3" width="20" height="15" rx="2" /><path d="M8 22h8M12 18v4" /></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4.1-1L3 21l1.9-5.1A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8 11h8M8 14h5" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  gear: <><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="m19.4 15.1 1.2 1.1-2 3.4-1.5-.5a8.7 8.7 0 0 1-2.1 1.2l-.3 1.7h-4l-.4-1.7a9 9 0 0 1-2-1.2l-1.6.5-2-3.4 1.2-1.1a8.5 8.5 0 0 1 0-2.4l-1.2-1.1 2-3.4 1.6.5a9 9 0 0 1 2-1.2l.4-1.7h4l.3 1.7a8.7 8.7 0 0 1 2.1 1.2l1.5-.5 2 3.4-1.2 1.1a8.5 8.5 0 0 1 0 2.4Z" transform="translate(0,-1) scale(.93)" /></>,
  location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
};

function Icon({ name, size = 21, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name] || iconPaths.layers}
    </svg>
  );
}

const services = [
  { icon: "globe", name: "Website Development", description: "Modern, responsive websites that strengthen your brand and turn visits into enquiries.", anchor: "mds-packages", detail: "Online presence" },
  { icon: "phone", name: "Mobile App Development", description: "Thoughtful Android and iOS experiences for customers, students, teams and businesses.", anchor: "mds-packages", detail: "Mobile experiences" },
  { icon: "users", name: "CRM Solutions", description: "One place to manage leads, customers, follow-ups, sales and day-to-day operations.", anchor: "mds-crm", detail: "Customer management" },
  { icon: "bolt", name: "Business Automation", description: "Connect workflows with dashboards, notifications and integrations that reduce manual work.", anchor: "mds-automation", detail: "Smarter operations" },
  { icon: "headset", name: "Maintenance & Support", description: "Technical care, updates, security monitoring and support as your needs evolve.", anchor: "mds-support", detail: "Long-term partnership" },
];

const websitePackages = [
  { name: "Starter Website", subtitle: "Establish a professional presence", features: ["Up to 5 pages", "Responsive design", "Contact / enquiry form", "WhatsApp button & social links", "Basic SEO"] },
  { name: "Business Website", subtitle: "Make your business easier to discover", featured: true, features: ["Up to 10 pages", "Professional UI/UX", "Enquiry management", "Gallery & Google Maps", "Analytics integration"] },
  { name: "Professional Website", subtitle: "A more connected online experience", features: ["Custom UI/UX & multiple pages", "Admin panel & blog/news", "Advanced enquiry forms", "Advanced integrations & analytics"] },
  { name: "Custom / Enterprise", subtitle: "Built around specific operations", features: ["Custom dashboards & user roles", "Payment & booking systems", "API integrations & e-commerce", "Membership systems"] },
];

const appPackages = [
  { name: "Basic App", subtitle: "The essentials, designed well", features: ["Login & profile", "Basic dashboard", "Notifications"] },
  { name: "Business App", subtitle: "A better experience for everyday users", featured: true, features: ["Customer / student management", "Payment integration", "Admin panel & reports"] },
  { name: "Professional App", subtitle: "More capability as your platform grows", features: ["Multiple user roles", "Payment gateway & CRM integration", "API integration & database"] },
  { name: "Enterprise App", subtitle: "Tailored to complex requirements", features: ["Multi-vendor / booking platforms", "AI-enabled applications"] },
];

const crmFeatures = [
  "Lead allocation and status tracking",
  "Sales pipeline and conversion tracking",
  "Customer information and communication history",
  "Follow-up reminders and task management",
  "Revenue and performance dashboards",
];

const educationFeatures = [
  { icon: "users", name: "Student Management", description: "Profiles, batch allocation and course management" },
  { icon: "calendar", name: "Attendance", description: "Student and trainer attendance with reports" },
  { icon: "wallet", name: "Fees & Payments", description: "Collections, instalments, tracking and receipts" },
  { icon: "book", name: "Academics", description: "Curriculum, assessments, results and progress" },
  { icon: "school", name: "Parent Portal", description: "Attendance, progress, fees and achievements" },
  { icon: "chart", name: "Management", description: "Dashboards, reports, staff and notifications" },
];

const steps = ["Understand", "Design", "Develop", "Test", "Deploy", "Train & Maintain"];
const carePlans = [
  { name: "Basic Care", detail: "Everyday essentials", features: ["Technical support & bug fixes", "Website updates", "Security monitoring"] },
  { name: "Business Care", detail: "Stable, reliable operations", features: ["Database support", "Regular backups", "Performance monitoring"] },
  { name: "Growth Care", detail: "Improve and evolve", features: ["Priority support & feature upgrades", "Monthly technology review"] },
  { name: "Professional Care", detail: "Closer technical partnership", features: ["Server management", "Dedicated technical assistance"] },
];

const audiences = ["Startups", "Small Businesses", "Coaching Institutes", "Schools", "EdTech", "Corporates"];

function Heading({ kicker, title, description, align = "left" }) {
  return (
    <div className={`mds-heading${align === "center" ? " mds-heading--center" : ""}`}>
      <span className="mds-kicker">{kicker}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PlatformPreview() {
  const connected = [
    { icon: "globe", title: "Website", caption: "First impressions" },
    { icon: "phone", title: "Mobile App", caption: "User experience" },
    { icon: "users", title: "CRM", caption: "Relationships" },
    { icon: "bolt", title: "Automation", caption: "Better workflows" },
  ];

  return (
    <div className="mds-platform" aria-label="Illustration of an integrated website, mobile app, CRM and automation workspace">
      <div className="mds-platform-halo" aria-hidden="true" />
      <div className="mds-platform-window">
        <div className="mds-platform-bar">
          <div className="mds-window-mark" aria-hidden="true"><span /><span /><span /></div>
          <span className="mds-window-title">Digital workspace</span>
          <span className="mds-window-status"><span /> Connected</span>
        </div>
        <div className="mds-platform-content">
          <div className="mds-platform-overline"><span className="mds-platform-overline-icon"><Icon name="layers" size={17} /></span> ONE CONNECTED ECOSYSTEM</div>
          <h3>Everything works<br /><span>better together.</span></h3>
          <p>Your key digital tools, thoughtfully connected.</p>
          <div className="mds-platform-modules">
            {connected.map((item, index) => (
              <div className="mds-platform-module" key={item.title}>
                <div className={`mds-platform-module-icon mds-platform-module-icon--${index}`}><Icon name={item.icon} size={20} /></div>
                <span className="mds-platform-module-copy"><strong>{item.title}</strong><small>{item.caption}</small></span>
                <span className="mds-platform-module-check"><Icon name="check" size={13} /></span>
              </div>
            ))}
          </div>
          <div className="mds-platform-flow" aria-label="Example flow: enquiry, CRM, follow-up">
            <div className="mds-flow-label">A SIMPLE CONNECTED WORKFLOW</div>
            <div className="mds-flow-track">
              <span>Enquiry</span><Icon name="arrow" size={15} />
              <span>CRM</span><Icon name="arrow" size={15} />
              <span>Follow-up</span>
            </div>
          </div>
        </div>
        <div className="mds-platform-footer"><Icon name="shield" size={15} /> Designed for clarity, growth and ongoing support <span className="mds-platform-footer-dot" /></div>
      </div>
    </div>
  );
}

export default function DigitalSolutions() {
  const [activePackage, setActivePackage] = useState("website");
  const selectedPackages = activePackage === "website" ? websitePackages : appPackages;

  function onPackageKeyDown(event) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? "website" : event.key === "End" ? "app" : activePackage === "website" ? "app" : "website";
    setActivePackage(next);
    document.getElementById(`mds-tab-${next}`)?.focus();
  }

  return (
    <main className="mds-page" id="main-content">
      <section className="mds-hero" aria-labelledby="mds-hero-heading">
        <div className="mds-shell mds-hero-grid">
          <div className="mds-hero-copy">
            <div className="mds-hero-eyebrow"><span /> MINDSPARK DIGITAL SOLUTIONS</div>
            <h1 id="mds-hero-heading">Digital solutions.<br /><em>Real business impact.</em></h1>
            <p>From a professional website to a connected app, CRM or business workflow — we build practical technology that helps you run better and grow confidently.</p>
            <div className="mds-hero-actions">
              <a
                className="mds-btn mds-btn--primary"
                href={whatsappLink("your digital solutions services")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp <Icon name="arrowUp" size={18} />
              </a>
              <a
                className="mds-btn mds-btn--light"
                href={whatsappLink("discussing a new project with your team")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat with our team <Icon name="arrow" size={18} />
              </a>
            </div>
            <div className="mds-hero-values"><span><Icon name="check" size={15} /> Built around your needs</span><span><Icon name="check" size={15} /> Support beyond launch</span></div>
          </div>
          <PlatformPreview />
        </div>
      </section>

      <div className="mds-strength-strip" aria-label="Our focus">
        <div className="mds-shell mds-strength-inner"><span>Build</span><i /><span>Connect</span><i /><span>Manage</span><i /><span>Grow</span></div>
      </div>

      <section className="mds-section mds-introduction">
        <div className="mds-shell mds-intro-grid">
          <div><span className="mds-kicker">TECHNOLOGY WITH A PURPOSE</span><h2>From manual operations to a <span>more capable business.</span></h2></div>
          <div className="mds-intro-detail">
            <p>Good technology should make everyday work simpler. We help startups, businesses and institutions move from disconnected tasks to professional digital systems — without losing sight of the people using them.</p>
            <a href="#mds-process" className="mds-text-link">Discover our approach <Icon name="arrow" size={17} /></a>
          </div>
        </div>
      </section>

      <section className="mds-section mds-services" id="mds-services">
        <div className="mds-shell">
          <div className="mds-heading-row">
            <Heading kicker="OUR EXPERTISE" title="One team. Connected possibilities." description="The right digital foundation for where you are today — and where you want to go next." />
            <a
              className="mds-text-link mds-heading-action"
              href={whatsappLink("discussing a digital project")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss your project <Icon name="arrowUp" size={17} />
            </a>
          </div>
          <div className="mds-services-grid">
            {services.map((item, index) => (
              <a className="mds-service-card" href={`#${item.anchor}`} key={item.name}>
                <div className="mds-service-card-top"><span className="mds-service-icon"><Icon name={item.icon} size={25} /></span><span className="mds-service-index">0{index + 1}</span></div>
                <div><h3>{item.name}</h3><p>{item.description}</p></div>
                <div className="mds-service-bottom"><span>{item.detail}</span><span className="mds-service-arrow"><Icon name="arrowUp" size={17} /></span></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mds-section mds-packages" id="mds-packages">
        <div className="mds-shell">
          <Heading kicker="FIND YOUR STARTING POINT" title="A solution for every stage." description="Explore the website and mobile app options in our brochure. Final scope and pricing are discussed around your needs." align="center" />
          <div className="mds-package-tabs" role="tablist" aria-label="Choose solution type" onKeyDown={onPackageKeyDown}>
            <button id="mds-tab-website" type="button" role="tab" aria-selected={activePackage === "website"} aria-controls="mds-package-panel" tabIndex={activePackage === "website" ? 0 : -1} className={activePackage === "website" ? "is-active" : ""} onClick={() => setActivePackage("website")}><Icon name="globe" size={18} /> Websites</button>
            <button id="mds-tab-app" type="button" role="tab" aria-selected={activePackage === "app"} aria-controls="mds-package-panel" tabIndex={activePackage === "app" ? 0 : -1} className={activePackage === "app" ? "is-active" : ""} onClick={() => setActivePackage("app")}><Icon name="phone" size={18} /> Mobile Apps</button>
          </div>
          <div className="mds-package-grid" id="mds-package-panel" role="tabpanel" aria-labelledby={`mds-tab-${activePackage}`} tabIndex={0}>
            {selectedPackages.map((item, index) => (
              <article className={`mds-package-card${item.featured ? " mds-package-card--accent" : ""}`} key={item.name}>
                <div className="mds-package-top"><span className="mds-package-number">0{index + 1} / 04</span>{item.featured && <span className="mds-package-badge">For growing teams</span>}</div>
                <h3>{item.name}</h3>
                <p className="mds-package-subtitle">{item.subtitle}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}><Icon name="check" size={16} /><span>{feature}</span></li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`the ${item.name} ${activePackage === "website" ? "website" : "mobile app"} package`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mds-package-cta"
                >
                  Discuss this solution <Icon name="arrowUp" size={17} />
                </a>
              </article>
            ))}
          </div>
          <p className="mds-package-footnote">Features are based on the MindSpark Digital Solutions brochure. The right scope is confirmed after a discussion.</p>
        </div>
      </section>

      <section className="mds-section mds-crm" id="mds-crm">
        <div className="mds-shell mds-crm-layout">
          <div className="mds-crm-copy">
            <span className="mds-kicker mds-kicker--inverse">CRM SOLUTIONS</span>
            <h2>From first enquiry to lasting relationship.</h2>
            <p>Bring customer details, sales activity and follow-ups together in a system your team can actually use.</p>
            <a
              href={whatsappLink("your CRM solutions for customer and lead management")}
              target="_blank"
              rel="noopener noreferrer"
              className="mds-btn mds-btn--primary"
            >
              Explore CRM solutions <Icon name="arrowUp" size={17} />
            </a>
          </div>
          <div className="mds-crm-panel">
            <div className="mds-crm-panel-heading"><span><Icon name="layers" size={19} /> Connected operations</span><small>WHAT YOUR CRM CAN SUPPORT</small></div>
            {crmFeatures.map((item, index) => (
              <div className="mds-crm-item" key={item}>
                <span className="mds-crm-item-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
                <Icon name="check" size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mds-section mds-automation" id="mds-automation">
        <div className="mds-shell mds-automation-layout">
          <span className="mds-automation-icon"><Icon name="bolt" size={28} /></span>
          <div>
            <span className="mds-kicker">BUSINESS AUTOMATION</span>
            <h2>Less repetitive work. More room to grow.</h2>
            <p>Connect dashboards, notifications, integrations and automated workflows to make daily operations easier to manage.</p>
          </div>
          <a
            href={whatsappLink("your business automation services")}
            target="_blank"
            rel="noopener noreferrer"
            className="mds-btn mds-btn--dark"
          >
            Discuss automation <Icon name="arrowUp" size={17} />
          </a>
        </div>
      </section>

      <section className="mds-section mds-education" id="mds-education">
        <div className="mds-shell">
          <div className="mds-heading-row">
            <Heading kicker="BUILT FOR EDUCATION" title="School operations, thoughtfully connected." description="We combine education experience with technology to build customised systems for schools and institutes." />
            <span className="mds-section-mini-label"><Icon name="school" size={18} /> Education-focused solutions</span>
          </div>
          <div className="mds-education-grid">
            {educationFeatures.map((item) => (
              <article className="mds-education-card" key={item.name}>
                <span className="mds-education-icon"><Icon name={item.icon} size={22} /></span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mds-section mds-process" id="mds-process">
        <div className="mds-shell">
          <Heading kicker="HOW WE WORK" title="Clear steps. Better collaboration." description="A straightforward process from understanding the problem to building and maintaining the right solution." align="center" />
          <ol className="mds-process-steps">
            {steps.map((step, index) => (
              <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mds-section mds-support" id="mds-support">
        <div className="mds-shell">
          <Heading kicker="MAINTENANCE & SUPPORT" title="Launch is only the beginning." description="Your software needs dependable support as your team, users and requirements change." />
          <div className="mds-care-grid">
            {carePlans.map((plan, index) => (
              <article className="mds-care-card" key={plan.name}>
                <span className="mds-care-number">0{index + 1}</span>
                <h3>{plan.name}</h3>
                <p>{plan.detail}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><Icon name="check" size={16} />{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mds-section mds-audience">
        <div className="mds-shell">
          <Heading kicker="WHO WE SERVE" title="Made for organisations ready to move forward." align="center" />
          <div className="mds-audience-tags">
            {audiences.map((item) => (
              <span key={item}><Icon name="check" size={15} /> {item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="mds-final-cta" aria-labelledby="mds-final-heading">
        <div className="mds-shell mds-final-content">
          <span className="mds-kicker mds-kicker--inverse">LET'S BUILD SOMETHING USEFUL</span>
          <h2 id="mds-final-heading">Your next chapter starts with <em>one conversation.</em></h2>
          <p>Tell us what you're planning. We'll help you explore the right website, app, CRM or automation solution.</p>
          <a href={`tel:${PHONE}`} className="mds-btn mds-btn--primary">
            <Icon name="phone" size={18} /> Call {PHONE_LABEL} <Icon name="arrowUp" size={18} />
          </a>
          <div className="mds-final-location"><Icon name="location" size={15} /> Pune, Maharashtra · MindSpark Digital Solutions</div>
        </div>
      </section>
    </main>
  );
}
  