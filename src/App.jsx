
import React, { useMemo, useState } from "react";
import "./App.css";

const BUSINESS = {
  name: "Ayush Videography",
  phone: "8434034498",
  phoneLink: "tel:8434034498",
  instagram: "https://www.instagram.com/a.s.videography027/",
  address: "SH 70, Sirdalla, Bihar 805127",
  map: "https://www.google.com/maps/search/?api=1&query=SH+70%2C+Sirdalla%2C+Bihar+805127",
  areas: "Nawada · Gaya · Bihar",
};

const photos = {
  hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90",
  wedding: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
  couple: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
  decor: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
  details: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85",
};

const services = [
  {
    number: "01",
    icon: "◈",
    title: "Wedding Photography",
    description: "Preserving the emotions, traditions and beautiful details of your wedding day.",
  },
  {
    number: "02",
    icon: "▶",
    title: "Cinematic Wedding Films",
    description: "A thoughtfully edited film that brings your celebration back to life.",
  },
  {
    number: "03",
    icon: "♡",
    title: "Pre-Wedding Shoots",
    description: "Creative couple photography in locations that feel special to you.",
  },
  {
    number: "04",
    icon: "✦",
    title: "Birthday Photography",
    description: "Memories of birthdays, family gatherings and personal celebrations.",
  },
  {
    number: "05",
    icon: "⌁",
    title: "Event Coverage",
    description: "Photography and video coverage for special occasions and functions.",
  },
  {
    number: "06",
    icon: "⌖",
    title: "Drone Coverage",
    description: "Aerial views for selected events, subject to permissions and conditions.",
  },
];

const packages = [
  {
    name: "Classic",
    price: 14999,
    subtitle: "Simple moments, beautifully captured.",
    description: "A starting option for smaller celebrations.",
    features: [
      "Event photography",
      "Selected edited photographs",
      "Basic video coverage",
      "Digital delivery",
    ],
  },
  {
    name: "Premium",
    price: 27999,
    subtitle: "A complete celebration story.",
    description: "For customers looking for photography and film coverage.",
    features: [
      "Photography coverage",
      "Cinematic highlight film",
      "Edited photographs",
      "Event video coverage",
      "Digital delivery",
    ],
    popular: true,
  },
  {
    name: "Cinematic",
    price: 44999,
    subtitle: "More creative coverage for your day.",
    description: "An extended package to discuss for larger events.",
    features: [
      "Extended event coverage",
      "Cinematic highlight film",
      "Photography coverage",
      "Creative video editing",
      "Digital delivery",
    ],
  },
];

const addOns = [
  ["Photography", "Extra photographer", 3500],
  ["Photography", "Additional candid coverage", 4500],
  ["Photography", "Traditional photography", 3000],
  ["Photography", "Family portrait session", 1500],
  ["Photography", "Couple portrait session", 2000],
  ["Photography", "Additional event coverage", 2500],
  ["Photography", "Pre-wedding shoot", 4999],
  ["Photography", "Post-wedding shoot", 3999],
  ["Photography", "Engagement photography", 2999],
  ["Photography", "Haldi photography", 2499],
  ["Photography", "Mehendi photography", 2499],
  ["Photography", "Reception photography", 2999],
  ["Video", "Cinematic highlight film", 4500],
  ["Video", "Full event video", 3500],
  ["Video", "Short social media reel", 1500],
  ["Video", "Wedding teaser", 1999],
  ["Video", "Long-form wedding film", 5000],
  ["Video", "Same-day edit enquiry", 3500],
  ["Video", "Documentary-style edit", 3000],
  ["Video", "Additional camera coverage", 3000],
  ["Special Coverage", "Drone coverage", 3999],
  ["Special Coverage", "Venue aerial shots", 2500],
  ["Special Coverage", "Entry coverage", 2000],
  ["Special Coverage", "Stage coverage", 2000],
  ["Special Coverage", "Live event stream enquiry", 5000],
  ["Albums & Prints", "Printed photo album", 2999],
  ["Albums & Prints", "Premium photo album", 4999],
  ["Albums & Prints", "Photo frame", 999],
  ["Albums & Prints", "Large wall print", 1499],
  ["Albums & Prints", "Mini photo book", 1499],
  ["Editing", "Advanced colour grading", 1500],
  ["Editing", "Photo retouching set", 1200],
  ["Editing", "Additional video edit", 2000],
  ["Editing", "Music-based highlight edit", 1800],
  ["Editing", "Custom title design", 1000],
  ["Other", "Extra delivery copy", 500],
  ["Other", "Travel arrangement enquiry", 1000],
  ["Other", "Custom service request", 1000],
].map(([category, name, price], index) => ({
  id: `addon-${index + 1}`,
  category,
  name,
  price,
}));

const faqs = [
  {
    question: "How can I enquire about a wedding booking?",
    answer: "Fill in the enquiry form, generate your receipt and send the prepared SMS to Ayush Videography. The team can discuss your requirements, availability and final quote.",
  },
  {
    question: "Which locations do you cover?",
    answer: "The service area includes Nawada, Gaya and other locations in Bihar. Share your event location to discuss travel and availability.",
  },
  {
    question: "Can I request a custom package?",
    answer: "Yes. Select the services you are interested in using the custom package builder and contact the team for a final quote.",
  },
  {
    question: "Are the displayed prices final?",
    answer: "No. They are indicative estimates for planning. Confirm the final price, coverage hours and deliverables directly with the business.",
  },
  {
    question: "Can I book pre-wedding photography?",
    answer: "You can enquire about pre-wedding photography using the booking form or by calling the business.",
  },
  {
    question: "Do you cover birthdays and family events?",
    answer: "Birthday photography and event coverage are among the listed services. Contact the team to discuss the details.",
  },
  {
    question: "How do I check availability?",
    answer: "Call the business with your event date and location. Availability is confirmed directly by the team.",
  },
  {
    question: "How will I receive my photographs and videos?",
    answer: "Digital delivery can be discussed with the team. Confirm the delivery format and expected timeline before booking.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us your plan",
    description: "Share your event type, date, location and photography requirements.",
  },
  {
    number: "02",
    title: "Discuss your package",
    description: "Talk through the coverage, services and budget that suit your event.",
  },
  {
    number: "03",
    title: "Confirm the details",
    description: "Check availability, final pricing, deliverables and booking terms directly.",
  },
  {
    number: "04",
    title: "Enjoy your celebration",
    description: "Let the team know the important moments and memories you want captured.",
  },
];

const money = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="instagram-dot" />
    </svg>
  );
}

function InstagramLink({ className = "" }) {
  return (
    <a
      className={`instagram-link ${className}`}
      href={BUSINESS.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Ayush Videography Instagram profile"
    >
      <InstagramIcon />
      <span>Instagram</span>
      <span className="external-arrow">↗</span>
    </a>
  );
}

function SectionLabel({ children }) {
  return <div className="section-label">{children}</div>;
}

function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("Premium");
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [addonSearch, setAddonSearch] = useState("");
  const [addonCategory, setAddonCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const [notice, setNotice] = useState("");
  const [receipt, setReceipt] = useState(null);

  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    event: "Wedding",
    date: "",
    location: "",
    message: "",
  });

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const categories = [
    "All",
    ...new Set(addOns.map((item) => item.category)),
  ];

  const filteredAddOns = useMemo(() => {
    return addOns.filter((item) => {
      const categoryMatch =
        addonCategory === "All" || item.category === addonCategory;
      const searchMatch = item.name
        .toLowerCase()
        .includes(addonSearch.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [addonCategory, addonSearch]);

  const customTotal = useMemo(() => {
    return 9999 + addOns
      .filter((item) => selectedAddOns.includes(item.id))
      .reduce((total, item) => total + item.price, 0);
  }, [selectedAddOns]);

  const selectedServices = useMemo(() => {
    return addOns.filter((item) =>
      selectedAddOns.includes(item.id)
    );
  }, [selectedAddOns]);

  const updateBooking = (event) => {
    const { name, value } = event.target;

    setBooking((previous) => ({
      ...previous,
      [name]: value,
    }));

    setReceipt(null);
    setNotice("");
  };

  const toggleAddOn = (id) => {
    setSelectedAddOns((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    setReceipt(null);
    setNotice("");
  };

  const closeMenu = () => setMenuOpen(false);

  const choosePackage = (name) => {
    setSelectedPackage(name);
    setReceipt(null);

    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const enquireCustomPackage = () => {
    setSelectedPackage("Custom Package");
    setReceipt(null);

    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const submitBooking = (event) => {
    event.preventDefault();

    const cleanName = booking.name.trim();
    const cleanPhone = booking.phone.replace(/\D/g, "");
    const cleanLocation = booking.location.trim();

    if (cleanName.length < 2 || cleanName.length > 70) {
      setNotice("Please enter a valid name (2–70 characters).");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setNotice("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (cleanLocation.length < 2 || cleanLocation.length > 100) {
      setNotice("Please enter a valid event location.");
      return;
    }

    if (booking.message.length > 500) {
      setNotice("Please keep your additional message under 500 characters.");
      return;
    }

    const packageDetails = packages.find(
      (item) => item.name === selectedPackage
    );

    const packagePrice =
      selectedPackage === "Custom Package"
        ? customTotal
        : packageDetails?.price || 0;

    const receiptId = `AV-${Date.now().toString().slice(-8)}`;
    const createdAt = new Date().toLocaleString("en-IN");

    const serviceLines = selectedServices.length
      ? selectedServices.map(
          (item) => `${item.name} (${money(item.price)})`
        )
      : ["No additional services selected"];

    const smsMessage = [
      "AYUSH VIDEOGRAPHY - NEW ENQUIRY",
      `ID: ${receiptId}`,
      `Name: ${cleanName}`,
      `Customer Phone: ${cleanPhone}`,
      `Event: ${booking.event}`,
      `Date: ${booking.date}`,
      `Location: ${cleanLocation}`,
      `Package: ${selectedPackage}`,
      `Estimated Amount: ${money(packagePrice)}`,
      "Additional Services:",
      ...serviceLines,
      `Requirements: ${booking.message.trim() || "Not provided"}`,
      `Prepared: ${createdAt}`,
      "Please contact the customer.",
    ].join("\n");

    const smsHref =
      `sms:${BUSINESS.phone}?body=${encodeURIComponent(smsMessage)}`;

    setReceipt({
      id: receiptId,
      createdAt,
      customerName: cleanName,
      customerPhone: cleanPhone,
      event: booking.event,
      date: booking.date,
      location: cleanLocation,
      packageName: selectedPackage,
      packagePrice,
      services: selectedServices,
      message: booking.message.trim(),
      smsHref,
    });

    setNotice("Your enquiry receipt is ready. Review the details below.");
    
    setTimeout(() => {
      document.getElementById("enquiry-receipt")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 150);
  };

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="website-shell">
      {introVisible && (
        <div className="intro-screen">
          <div className="intro-decoration intro-decoration-one" />
          <div className="intro-decoration intro-decoration-two" />

          <div className="intro-content">
            <span className="intro-overline">THE ART OF REMEMBERING</span>
            <div className="intro-monogram">A</div>
            <h1>AYUSH <em>VIDEOGRAPHY</em></h1>
            <p>WEDDINGS · STORIES · MEMORIES</p>

            <button
              className="intro-enter"
              type="button"
              onClick={() => setIntroVisible(false)}
            >
              ENTER EXPERIENCE <span>↗</span>
            </button>
          </div>

          <span className="intro-bottom">SIRDALLA · BIHAR</span>
        </div>
      )}

      <div className="top-strip">
        <span>WEDDING PHOTOGRAPHY & CINEMATIC FILMS</span>
        <span>{BUSINESS.areas}</span>
      </div>

      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">A</span>
          <span className="brand-name">
            AYUSH
            <small>VIDEOGRAPHY</small>
          </span>
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? "navigation-open" : ""}`}
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#booking" onClick={closeMenu}>Booking</a>
          <a href="#custom-package" onClick={closeMenu}>Custom</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <InstagramLink className="mobile-instagram" />
        </nav>

        <a className="header-cta" href="#booking">Enquire Now ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image">
            <img src={photos.hero} alt="Wedding celebration setting" />
          </div>
          <div className="hero-overlay" />

          <div className="hero-content">
            <p className="hero-eyebrow">EVERY MOMENT HAS A STORY</p>
            <h1>
              Your Moments.
              <br />
              <em>Our Memories.</em>
            </h1>
            <p className="hero-text">
              Thoughtful photography and cinematic films for the
              celebrations that matter most.
            </p>

            <div className="hero-buttons">
              <a className="primary-button" href="#booking">
                Plan Your Event <span>↗</span>
              </a>
              <a className="hero-secondary" href="#portfolio">
                Explore Our Work
              </a>
            </div>
          </div>

          <div className="hero-footer">
            <span>WEDDINGS · EVENTS · CELEBRATIONS</span>
            <span>SIRDALLA, BIHAR</span>
          </div>

          <div className="hero-side-note">CAPTURED WITH CARE</div>
        </section>

        <section className="welcome-band">
          <span className="welcome-star">✳</span>
          <p>The day may pass. The photographs bring you back.</p>
          <span className="welcome-star">✳</span>
        </section>

        <section className="about section-pad" id="about">
          <SectionLabel>01 — OUR STORY</SectionLabel>

          <div className="about-grid">
            <div>
              <p className="small-overline">A LITTLE ABOUT US</p>
              <h2 className="section-title">
                Moments pass.
                <br />
                <em>Memories stay.</em>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                At Ayush Videography, we believe every celebration has
                its own story. Our aim is to capture the important
                moments, genuine emotions and beautiful details that
                make your event memorable.
              </p>
              <p>
                From weddings and pre-wedding shoots to birthdays and
                family events, we work to create photographs and films
                you can revisit for years.
              </p>
              <a className="inline-link" href="#services">
                Discover our services ↗
              </a>
            </div>
          </div>

          <div className="about-bottom">
            <div className="about-image">
              <img src={photos.details} alt="Wedding detail inspiration" />
              <span>THE LITTLE DETAILS MATTER</span>
            </div>

            <div className="about-note">
              <span className="gold-line" />
              <p className="about-quote">
                “A photograph is a small window into a moment you never
                want to forget.”
              </p>
              <span className="about-signature">Ayush Videography</span>
            </div>
          </div>
        </section>

        <section className="camera-story section-pad">
          <div className="camera-story-image">
            <img src={photos.wedding} alt="Wedding photography inspiration" />
          </div>

          <div className="camera-story-content">
            <SectionLabel>THE CAMERA STORY</SectionLabel>
            <p className="small-overline">MORE THAN JUST PICTURES</p>
            <h2 className="section-title">
              A story in
              <br />
              <em>every frame.</em>
            </h2>
            <p>
              The laughter, the traditions, the decorations and the
              little moments in between. We believe that every part
              of a celebration deserves thoughtful attention.
            </p>
            <a href="#portfolio" className="inline-link">
              Explore visual inspiration ↗
            </a>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <SectionLabel>02 — WHAT WE DO</SectionLabel>

          <div className="section-heading-row">
            <h2 className="section-title">
              Made for your
              <br />
              <em>special moments.</em>
            </h2>
            <p>Photography and films for celebrations, big and small.</p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  href="#booking"
                  aria-label={`Enquire about ${service.title}`}
                  className="service-arrow"
                >
                  ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="process-section section-pad" id="process">
          <SectionLabel>03 — HOW IT WORKS</SectionLabel>

          <div className="section-heading-row">
            <h2 className="section-title">
              Simple steps.
              <br />
              <em>Beautiful memories.</em>
            </h2>
            <p>
              From the first conversation to the final delivery,
              start with a clear plan.
            </p>
          </div>

          <div className="process-grid">
            {steps.map((step) => (
              <article className="process-card" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio section-pad" id="portfolio">
          <SectionLabel>04 — VISUAL INSPIRATION</SectionLabel>

          <div className="section-heading-row">
            <h2 className="section-title">
              A feeling worth
              <br />
              <em>remembering.</em>
            </h2>
            <p>A glimpse of the wedding photography style we love.</p>
          </div>

          <div className="gallery-grid">
            <figure className="gallery-main">
              <img src={photos.hero} alt="Wedding venue inspiration" />
              <figcaption>
                <span>01</span>
                <strong>The Celebration</strong>
              </figcaption>
            </figure>

            <div className="gallery-side">
              <figure className="gallery-detail">
                <img src={photos.couple} alt="Wedding couple photography inspiration" />
                <figcaption>
                  <span>02</span>
                  <strong>Beautiful Moments</strong>
                </figcaption>
              </figure>

              <figure className="gallery-detail">
                <img src={photos.decor} alt="Wedding decoration inspiration" />
                <figcaption>
                  <span>03</span>
                  <strong>Little Details</strong>
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="image-disclaimer">
            Sample reference images for design inspiration. These are
            not verified photographs of Ayush Videography's own work.
          </p>
        </section>

        <section className="packages section-pad" id="packages">
          <SectionLabel>05 — PACKAGES</SectionLabel>

          <div className="section-heading-row">
            <h2 className="section-title">
              Choose what
              <br />
              <em>feels right.</em>
            </h2>
            <p>
              Starting estimates to help you plan. Final services and
              pricing must be confirmed with the team.
            </p>
          </div>

          <div className="package-grid">
            {packages.map((item) => (
              <article
                className={`package-card ${item.popular ? "featured" : ""}`}
                key={item.name}
              >
                {item.popular && (
                  <span className="package-tag">POPULAR CHOICE</span>
                )}

                <p className="package-kicker">
                  THE {item.name.toUpperCase()} COLLECTION
                </p>

                <h3>{item.name}</h3>
                <p className="package-subtitle">{item.subtitle}</p>

                <div className="package-price">{money(item.price)}</div>
                <span className="package-caption">Indicative estimate</span>
                <p className="package-description">{item.description}</p>

                <div className="package-divider" />

                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}><span>✓</span>{feature}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="package-select"
                  onClick={() => choosePackage(item.name)}
                >
                  Select {item.name} <span>↗</span>
                </button>
              </article>
            ))}
          </div>

          <p className="pricing-note">
            Prices are planning estimates, not confirmed offers. Please
            confirm coverage hours, deliverables, availability and final
            pricing directly before booking.
          </p>
        </section>

        <section className="booking section-pad" id="booking">
          <SectionLabel>06 — LET'S PLAN YOUR DAY</SectionLabel>

          <div className="booking-grid">
            <div className="booking-intro-column">
              <p className="small-overline">START A CONVERSATION</p>

              <h2 className="section-title">
                Tell us about
                <br />
                <em>your celebration.</em>
              </h2>

              <p className="booking-intro">
                Share a few details about your event. Generate your
                enquiry receipt and send it to the team by SMS.
              </p>

              <div className="booking-contact">
                <span>CALL AYUSH VIDEOGRAPHY</span>
                <a href={BUSINESS.phoneLink}>{BUSINESS.phone}</a>
              </div>

              <div className="booking-side-note">
                <span>✳</span>
                <p>Every celebration begins with a conversation.</p>
              </div>
            </div>

            <div className="booking-form-card">
              <div className="form-card-heading">
                <span>BOOKING ENQUIRY</span>
                <span>01 / 01</span>
              </div>

              <form onSubmit={submitBooking}>
                <div className="form-grid">
                  <label className="form-field">
                    Your name *
                    <input
                      name="name"
                      value={booking.name}
                      onChange={updateBooking}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      minLength={2}
                      maxLength={70}
                      required
                    />
                  </label>

                  <label className="form-field">
                    Your phone number *
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      value={booking.phone}
                      onChange={updateBooking}
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                      maxLength={15}
                      required
                    />
                  </label>

                  <label className="form-field">
                    Event type *
                    <select
                      name="event"
                      value={booking.event}
                      onChange={updateBooking}
                    >
                      <option>Wedding</option>
                      <option>Pre-Wedding</option>
                      <option>Engagement</option>
                      <option>Birthday</option>
                      <option>Family Function</option>
                      <option>Other Event</option>
                    </select>
                  </label>

                  <label className="form-field">
                    Event date *
                    <input
                      type="date"
                      name="date"
                      min={minDate}
                      value={booking.date}
                      onChange={updateBooking}
                      required
                    />
                  </label>

                  <label className="form-field full-field">
                    Event location *
                    <input
                      name="location"
                      value={booking.location}
                      onChange={updateBooking}
                      placeholder="Village, town or city"
                      maxLength={100}
                      required
                    />
                  </label>

                  <label className="form-field full-field">
                    Interested package
                    <select
                      value={selectedPackage}
                      onChange={(event) => {
                        setSelectedPackage(event.target.value);
                        setReceipt(null);
                        setNotice("");
                      }}
                    >
                      {packages.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name} — {money(item.price)}
                        </option>
                      ))}
                      <option value="Custom Package">Custom Package</option>
                    </select>
                  </label>

                  <label className="form-field full-field">
                    Tell us more (optional)
                    <textarea
                      name="message"
                      rows="4"
                      value={booking.message}
                      onChange={updateBooking}
                      maxLength={500}
                      placeholder="Share any special requirements..."
                    />
                    <small className="character-count">
                      {booking.message.length}/500 characters
                    </small>
                  </label>
                </div>

                <div className="form-bottom">
                  <p>
                    Review your information before generating your
                    enquiry receipt. This does not confirm a booking.
                  </p>

                  <button type="submit" className="primary-button">
                    Generate Receipt <span>↗</span>
                  </button>
                </div>

                {notice && (
                  <p className="notice" role="status">{notice}</p>
                )}
              </form>

              {receipt && (
                <div className="enquiry-receipt" id="enquiry-receipt">
                  <div className="receipt-top">
                    <div>
                      <span className="receipt-kicker">
                        {BUSINESS.name.toUpperCase()}
                      </span>
                      <h3>Enquiry Receipt</h3>
                      <p>Thank you for your interest.</p>
                    </div>
                    <span className="receipt-symbol">A</span>
                  </div>

                  <div className="receipt-id-row">
                    <span>ENQUIRY REFERENCE</span>
                    <strong>{receipt.id}</strong>
                  </div>

                  <div className="receipt-section">
                    <h4>Customer Details</h4>
                    <p>
                      <span>Customer name</span>
                      <strong>{receipt.customerName}</strong>
                    </p>
                    <p>
                      <span>Customer phone</span>
                      <strong>{receipt.customerPhone}</strong>
                    </p>
                  </div>

                  <div className="receipt-section">
                    <h4>Event Details</h4>
                    <p>
                      <span>Event type</span>
                      <strong>{receipt.event}</strong>
                    </p>
                    <p>
                      <span>Event date</span>
                      <strong>{receipt.date}</strong>
                    </p>
                    <p>
                      <span>Event location</span>
                      <strong>{receipt.location}</strong>
                    </p>
                  </div>

                  <div className="receipt-section">
                    <h4>Package Details</h4>
                    <p>
                      <span>Selected package</span>
                      <strong>{receipt.packageName}</strong>
                    </p>
                    <p>
                      <span>Package estimate</span>
                      <strong>{money(receipt.packagePrice)}</strong>
                    </p>

                    {receipt.services.length > 0 && (
                      <div className="receipt-services">
                        <span>Additional services</span>
                        {receipt.services.map((item) => (
                          <p key={item.id}>
                            <span>{item.name}</span>
                            <strong>{money(item.price)}</strong>
                          </p>
                        ))}
                      </div>
                    )}

                    {receipt.message && (
                      <div className="receipt-message">
                        <span>Special requirements</span>
                        <strong>{receipt.message}</strong>
                      </div>
                    )}
                  </div>

                  <div className="receipt-bottom">
                    <span>Prepared: {receipt.createdAt}</span>
                    <span>Business: {BUSINESS.phone}</span>
                    <span>
                      This is an enquiry receipt, not a confirmed booking
                      or payment receipt.
                    </span>
                  </div>

                  <div className="receipt-actions">
                    <a
                      className="primary-button receipt-send-button"
                      href={receipt.smsHref}
                    >
                      Send Enquiry by SMS <span>↗</span>
                    </a>

                    <button
                      type="button"
                      className="outline-button receipt-print-button"
                      onClick={printReceipt}
                    >
                      Print / Save Receipt
                    </button>
                  </div>

                  <p className="receipt-help">
                    Your phone's SMS app will open with the business
                    number and enquiry details. Review the message and
                    press Send to deliver it to the owner.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="custom-package section-pad" id="custom-package">
          <SectionLabel>07 — BUILD YOUR OWN PACKAGE</SectionLabel>

          <div className="custom-layout">
            <div className="custom-intro">
              <p className="small-overline">MADE AROUND YOUR EVENT</p>

              <h2 className="section-title">
                Your event.
                <br />
                <em>Your package.</em>
              </h2>

              <p>
                Choose the additional services you want to discuss.
                Your estimated total updates as you select items.
              </p>

              <div className="custom-base-card">
                <span>Custom package base estimate</span>
                <strong>{money(9999)}</strong>
                <small>Starting estimate before add-ons</small>
              </div>
            </div>

            <div className="custom-builder">
              <div className="builder-heading-row">
                <div>
                  <span className="builder-kicker">PACKAGE BUILDER</span>
                  <h3>Choose your services</h3>
                </div>
                <span className="addon-count">
                  {selectedAddOns.length} selected
                </span>
              </div>

              <div className="addon-search-wrap">
                <input
                  type="search"
                  value={addonSearch}
                  onChange={(event) => setAddonSearch(event.target.value)}
                  placeholder="Search services..."
                  aria-label="Search add-on services"
                />
              </div>

              <div className="addon-categories" aria-label="Filter add-ons">
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={addonCategory === category ? "active" : ""}
                    onClick={() => setAddonCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="addon-list">
                {filteredAddOns.map((item) => (
                  <label className="addon-row" key={item.id}>
                    <span className="addon-check-label">
                      <input
                        type="checkbox"
                        checked={selectedAddOns.includes(item.id)}
                        onChange={() => toggleAddOn(item.id)}
                      />
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.category}</small>
                      </span>
                    </span>

                    <strong className="addon-price">
                      + {money(item.price)}
                    </strong>
                  </label>
                ))}

                {filteredAddOns.length === 0 && (
                  <p className="no-addons">No matching services found.</p>
                )}
              </div>

              <div className="custom-total">
                <div>
                  <span>YOUR ESTIMATED TOTAL</span>
                  <small>Base package + selected services</small>
                </div>
                <strong>{money(customTotal)}</strong>
              </div>

              <p className="estimate-note">
                This is an indicative calculation only. Final availability,
                services, taxes, travel and pricing must be confirmed
                directly with Ayush Videography.
              </p>

              <button
                type="button"
                className="primary-button custom-cta"
                onClick={enquireCustomPackage}
              >
                Enquire About My Package <span>↗</span>
              </button>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <SectionLabel>08 — COMMON QUESTIONS</SectionLabel>

          <div className="faq-layout">
            <div className="faq-heading">
              <p className="small-overline">A FEW ANSWERS</p>

              <h2 className="section-title">
                Good to
                <br />
                <em>know.</em>
              </h2>

              <p>Still have questions? Contact the team directly.</p>

              <a href={BUSINESS.phoneLink} className="inline-link">
                Call us ↗
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article className="faq-item" key={faq.question}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={openFaq === index}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                  >
                    <span className="faq-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.question}</span>
                    <span className="faq-plus">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === index && (
                    <p className="faq-answer">{faq.answer}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <SectionLabel>09 — GET IN TOUCH</SectionLabel>

          <div className="contact-content">
            <p className="small-overline">LET'S TALK ABOUT YOUR DAY</p>

            <h2 className="section-title">
              Let's make something
              <br />
              <em>memorable together.</em>
            </h2>

            <p className="contact-description">
              Have an event coming up? Get in touch to discuss your
              requirements and check availability.
            </p>

            <div className="contact-actions">
              <a className="primary-button" href={BUSINESS.phoneLink}>
                Call {BUSINESS.phone} <span>↗</span>
              </a>

              <InstagramLink />

              <a
                className="outline-button"
                href={BUSINESS.map}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Location ↗
              </a>
            </div>
          </div>

          <div className="contact-details">
            <div>
              <span>PHONE</span>
              <a href={BUSINESS.phoneLink}>{BUSINESS.phone}</a>
            </div>

            <div>
              <span>LOCATION</span>
              <a
                href={BUSINESS.map}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BUSINESS.address}
              </a>
            </div>

            <div>
              <span>SERVICE AREA</span>
              <p>{BUSINESS.areas}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-icon">A</span>
              <span className="brand-name">
                AYUSH
                <small>VIDEOGRAPHY</small>
              </span>
            </a>

            <p>
              Keeping your celebrations close, one photograph and
              one film at a time.
            </p>

            <InstagramLink />
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#about">Our Story</a>
            <a href="#services">Services</a>
            <a href="#process">How It Works</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#packages">Packages</a>
          </div>

          <div className="footer-column">
            <h3>Plan</h3>
            <a href="#booking">Booking Enquiry</a>
            <a href="#custom-package">Custom Package</a>
            <a href="#faq">FAQs</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Find Us</h3>
            <a href={BUSINESS.phoneLink}>{BUSINESS.phone}</a>
            <a
              href={BUSINESS.map}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sirdalla, Bihar
            </a>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ayush Videography</span>
          <span>WEDDINGS · STORIES · MEMORIES</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a className="mobile-call" href={BUSINESS.phoneLink}>
        <span>☎</span> Call Ayush Videography
      </a>
    </div>
  );
}

export default App;
