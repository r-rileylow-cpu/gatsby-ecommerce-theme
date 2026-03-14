import * as React from 'react';
import { Helmet } from 'react-helmet';

import './nwcp.css';

const { useState, useEffect, useRef, useCallback } = React;

const IndexPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  const sectionRefs = { about: aboutRef, services: servicesRef, contact: contactRef };

  // Scroll reveal
  useEffect(() => {
    const revealElements = document.querySelectorAll(
      '.service-card, .stat-box, .why-item, .contact-info, .contact-form-wrapper'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Navbar scroll effect and active section
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);

    const scrollY = window.scrollY + 120;
    const sections = ['about', 'services', 'contact'];

    for (const id of sections) {
      const ref = sectionRefs[id];
      if (ref.current) {
        const top = ref.current.offsetTop;
        const height = ref.current.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          setActiveSection(id);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = sectionRefs[id]?.current;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>NWCP LTD | Bespoke Security for a Discerning Few</title>
        <meta
          name="description"
          content="NWCP LTD — Bespoke Security for a Discerning Few. UK-registered close protection company providing elite security services worldwide."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Raleway:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/jpeg" href="/images/nwcp-logo.jpg" />
      </Helmet>

      {/* Navigation */}
      <nav className={`nwcp-navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          <button
            className="nav-logo"
            onClick={() => scrollTo('about')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <img src="/images/nwcp-logo.jpg" alt="NWCP LTD" className="nav-logo-img" />
          </button>
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li>
              <button
                className={`nav-link${activeSection === 'about' ? ' active' : ''}`}
                onClick={() => scrollTo('about')}
              >
                About
              </button>
            </li>
            <li>
              <button
                className={`nav-link${activeSection === 'services' ? ' active' : ''}`}
                onClick={() => scrollTo('services')}
              >
                Services
              </button>
            </li>
            <li>
              <button
                className={`nav-link${activeSection === 'contact' ? ' active' : ''}`}
                onClick={() => scrollTo('contact')}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* About Section */}
      <section ref={aboutRef} id="about" className="nwcp-section about">
        <div className="nwcp-container">
          <h2 className="section-title">About NWCP LTD</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                North West Close Protection Ltd is a UK-registered close protection company founded
                on the principles of excellence, discretion and professionalism. With roots firmly
                planted in the North West of England, our organisation has grown to serve a
                distinguished clientele both domestically and across the globe.
              </p>
              <p>
                Our operatives are drawn exclusively from elite military backgrounds, each holding
                current SIA licences and extensive experience in hostile and high-risk environments.
                Every member of our team undergoes rigorous vetting and continuous professional
                development to ensure we remain at the forefront of the close protection industry.
              </p>
              <p>
                We understand that true security is invisible. Our operations are built on meticulous
                planning, real-time intelligence and an unwavering commitment to client
                confidentiality. Whether providing executive protection in London, travel security
                across Europe, or residential teams in remote locations, NWCP LTD delivers a service
                that is both seamless and uncompromising.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-box">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">SIA</span>
                <span className="stat-label">Licensed Operatives</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Operations Support</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Discretion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} id="services" className="nwcp-section services">
        <div className="nwcp-container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Close Protection</h3>
              <p>
                Dedicated Personal Protection Officers for individuals, executives, celebrities and
                dignitaries. Tailored security details designed around your lifestyle and threat
                profile.
              </p>
            </div>
            <div className="service-card">
              <h3>Risk &amp; Threat Assessment</h3>
              <p>
                Intelligence-led threat analysis and comprehensive security planning. We identify
                vulnerabilities and develop robust mitigation strategies before they become incidents.
              </p>
            </div>
            <div className="service-card">
              <h3>Travel Security Management</h3>
              <p>
                Advance reconnaissance, secure route planning and in-country support for domestic and
                international travel. Ensuring safe passage in any environment.
              </p>
            </div>
            <div className="service-card">
              <h3>Residential Security Teams</h3>
              <p>
                Discreet, professional protection at private residences and estates. Round-the-clock
                security presence with minimal intrusion on your daily life.
              </p>
            </div>
            <div className="service-card">
              <h3>Event Security</h3>
              <p>
                Bespoke security solutions for private events, corporate functions and high-profile
                gatherings. Comprehensive planning from venue assessment to on-the-day operations.
              </p>
            </div>
            <div className="service-card">
              <h3>Security Consultancy</h3>
              <p>
                Expert advisory services, policy development and hostile environment briefings.
                Strategic guidance to enhance your overall security posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="nwcp-section why-us">
        <div className="nwcp-container">
          <h2 className="section-title">Why Choose NWCP LTD</h2>
          <div className="why-grid">
            <div className="why-item">
              <span className="why-icon" role="img" aria-label="Medal">
                &#x1F396;
              </span>
              <h3>Elite Operatives</h3>
              <p>
                Former military professionals with extensive close protection experience and current
                SIA licensing.
              </p>
            </div>
            <div className="why-item">
              <span className="why-icon" role="img" aria-label="Lock">
                &#x1F510;
              </span>
              <h3>Absolute Discretion</h3>
              <p>
                Complete confidentiality guaranteed. Your privacy is our highest priority at every
                level of operation.
              </p>
            </div>
            <div className="why-item">
              <span className="why-icon" role="img" aria-label="Globe">
                &#x1F30D;
              </span>
              <h3>Global Reach</h3>
              <p>
                Operational capability across the globe with established networks and in-country
                expertise worldwide.
              </p>
            </div>
            <div className="why-item">
              <span className="why-icon" role="img" aria-label="Phone">
                &#x1F4DE;
              </span>
              <h3>24/7 Support</h3>
              <p>
                Round-the-clock operations centre providing immediate response and continuous support
                to all clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="nwcp-section contact">
        <div className="nwcp-container">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>
                For enquiries regarding our services or to discuss your security requirements, please
                contact us using the details below or complete the enquiry form.
              </p>
              <ul className="contact-details">
                <li>
                  <span className="contact-icon">&#x2709;</span>
                  <span>info@nwcpltd.com</span>
                </li>
                <li>
                  <span className="contact-icon">&#x1F310;</span>
                  <span>www.nwcpltd.com</span>
                </li>
                <li>
                  <span className="contact-icon">&#x1F4CD;</span>
                  <span>North West England, UK</span>
                </li>
                <li>
                  <span className="contact-icon">&#x1F552;</span>
                  <span>Available 24/7</span>
                </li>
              </ul>
            </div>
            <div className="contact-form-wrapper">
              {!formSubmitted ? (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Contact Number</label>
                    <input type="tel" id="phone" name="phone" placeholder="+44 ..." />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service of Interest</label>
                    <select id="service" name="service" required defaultValue="">
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option value="Close Protection">Close Protection</option>
                      <option value="Risk & Threat Assessment">Risk &amp; Threat Assessment</option>
                      <option value="Travel Security Management">Travel Security Management</option>
                      <option value="Residential Security Teams">Residential Security Teams</option>
                      <option value="Event Security">Event Security</option>
                      <option value="Security Consultancy">Security Consultancy</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      placeholder="Please describe your security requirements..."
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-gold btn-submit">
                    Send Enquiry
                  </button>
                </form>
              ) : (
                <div className="form-success">
                  <span className="success-icon">&#x2713;</span>
                  <h3>Enquiry Received</h3>
                  <p>
                    Thank you for your enquiry. A member of our team will be in contact within 24
                    hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="nwcp-footer">
        <div className="nwcp-container">
          <div className="footer-content">
            <img src="/images/nwcp-logo.jpg" alt="NWCP LTD" className="footer-logo-img" />
            <p className="footer-copy">
              &copy; 2026 North West Close Protection Ltd. All rights reserved.
            </p>
            <p className="footer-legal">
              Registered in England &amp; Wales | SIA Approved Contractor
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default IndexPage;
