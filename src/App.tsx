import { useState, useEffect } from 'react';
import './styles.css';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const testimonials = [
    { name: "Mike R.", role: "General Contractor, 15 years", quote: "Saved me from a lawsuit that would've ended my business. This ebook is worth 100x what I paid." },
    { name: "Sarah T.", role: "Electrical Contractor", quote: "Finally, insurance explained without the corporate jargon. Practical advice I actually used." },
    { name: "Carlos M.", role: "HVAC Specialist", quote: "Renegotiated my policy after reading Chapter 4. Cut my premiums by 23%." },
  ];

  const chapters = [
    { num: "01", title: "The Insurance Trap", desc: "Why most contractors are overpaying or dangerously underinsured" },
    { num: "02", title: "Coverage Decoded", desc: "GL, WC, E&O — what you actually need vs. what they sell you" },
    { num: "03", title: "The Claims Playbook", desc: "How to file claims that get approved, not denied" },
    { num: "04", title: "Negotiation Secrets", desc: "Insider tactics to cut premiums without cutting coverage" },
    { num: "05", title: "Risk Mitigation", desc: "Prevent problems before they become insurance nightmares" },
    { num: "06", title: "Scaling Smart", desc: "How your insurance needs change as you grow" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePurchase = () => {
    setShowModal(true);
  };

  return (
    <div className="app">
      {/* Blueprint Grid Background */}
      <div className="blueprint-bg" />

      {/* Navigation */}
      <nav className={`nav ${isVisible ? 'nav--visible' : ''}`}>
        <div className="nav__logo">
          <span className="nav__icon">&#9881;</span>
          <span>CONTRACTOR SHIELD</span>
        </div>
        <button className="nav__cta" onClick={handlePurchase}>GET THE EBOOK</button>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero__badge">
          <span className="badge__icon">&#9888;</span>
          <span>ESSENTIAL READING FOR EVERY CONTRACTOR</span>
        </div>

        <h1 className={`hero__title ${isVisible ? 'hero__title--visible' : ''}`}>
          <span className="hero__title-line">STOP GAMBLING</span>
          <span className="hero__title-line hero__title-line--accent">WITH YOUR</span>
          <span className="hero__title-line">BUSINESS</span>
        </h1>

        <p className={`hero__subtitle ${isVisible ? 'hero__subtitle--visible' : ''}`}>
          The no-BS guide to contractor insurance that protects your livelihood,
          saves you money, and keeps lawyers off your jobsite.
        </p>

        <div className={`hero__cta-group ${isVisible ? 'hero__cta-group--visible' : ''}`}>
          <button className="btn btn--primary" onClick={handlePurchase}>
            <span className="btn__text">DOWNLOAD NOW — $47</span>
            <span className="btn__subtext">Instant PDF Delivery</span>
          </button>
          <div className="hero__guarantee">
            <span className="guarantee__icon">&#10003;</span>
            <span>30-Day Money-Back Guarantee</span>
          </div>
        </div>

        <div className="hero__stats">
          <div className="stat">
            <span className="stat__number">2,847+</span>
            <span className="stat__label">Contractors Protected</span>
          </div>
          <div className="stat__divider" />
          <div className="stat">
            <span className="stat__number">$180K</span>
            <span className="stat__label">Avg. Savings/Year</span>
          </div>
          <div className="stat__divider" />
          <div className="stat">
            <span className="stat__number">156</span>
            <span className="stat__label">Pages of Expertise</span>
          </div>
        </div>
      </header>

      {/* Book Preview Section */}
      <section className="preview">
        <div className="preview__book">
          <div className="book">
            <div className="book__spine" />
            <div className="book__cover">
              <div className="book__cover-inner">
                <span className="book__label">THE DEFINITIVE GUIDE</span>
                <h3 className="book__title">CONTRACTOR INSURANCE</h3>
                <div className="book__divider" />
                <span className="book__subtitle">PROTECT • SAVE • GROW</span>
                <div className="book__badge">2024 EDITION</div>
              </div>
            </div>
          </div>
        </div>

        <div className="preview__content">
          <span className="section-label">WHAT'S INSIDE</span>
          <h2 className="section-title">6 CHAPTERS OF<br />BATTLE-TESTED WISDOM</h2>

          <div className="chapters">
            {chapters.map((chapter, idx) => (
              <div
                key={chapter.num}
                className="chapter"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <span className="chapter__num">{chapter.num}</span>
                <div className="chapter__content">
                  <h4 className="chapter__title">{chapter.title}</h4>
                  <p className="chapter__desc">{chapter.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem">
        <div className="problem__content">
          <span className="section-label section-label--light">THE HARD TRUTH</span>
          <h2 className="section-title section-title--light">
            67% OF CONTRACTORS ARE ONE LAWSUIT AWAY FROM LOSING EVERYTHING
          </h2>
          <div className="problem__grid">
            <div className="problem__item">
              <span className="problem__icon">&#9888;</span>
              <p>Underinsured and don't know it</p>
            </div>
            <div className="problem__item">
              <span className="problem__icon">&#36;</span>
              <p>Overpaying for coverage you don't need</p>
            </div>
            <div className="problem__item">
              <span className="problem__icon">&#10008;</span>
              <p>Claims denied due to policy loopholes</p>
            </div>
            <div className="problem__item">
              <span className="problem__icon">&#63;</span>
              <p>Confused by insurance industry jargon</p>
            </div>
          </div>
          <p className="problem__solution">
            <strong>This ebook fixes all of that.</strong> Written by a former insurance adjuster
            who switched sides to help contractors fight back.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <span className="section-label">FROM THE FIELD</span>
        <h2 className="section-title">TRUSTED BY CONTRACTORS<br />ACROSS THE COUNTRY</h2>

        <div className="testimonial-carousel">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`testimonial ${idx === testimonialIndex ? 'testimonial--active' : ''}`}
            >
              <blockquote className="testimonial__quote">"{t.quote}"</blockquote>
              <div className="testimonial__author">
                <div className="testimonial__avatar">{t.name.charAt(0)}</div>
                <div className="testimonial__info">
                  <span className="testimonial__name">{t.name}</span>
                  <span className="testimonial__role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="testimonial-dots">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === testimonialIndex ? 'dot--active' : ''}`}
                onClick={() => setTestimonialIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-section__content">
          <h2 className="cta-section__title">PROTECT YOUR BUSINESS TODAY</h2>
          <p className="cta-section__subtitle">
            One bad accident. One denied claim. That's all it takes.<br />
            Don't let it happen to you.
          </p>

          <div className="cta-section__box">
            <div className="price-tag">
              <span className="price-tag__was">$97</span>
              <span className="price-tag__now">$47</span>
              <span className="price-tag__save">SAVE 50%</span>
            </div>

            <ul className="cta-section__features">
              <li><span>&#10003;</span> 156-page comprehensive PDF guide</li>
              <li><span>&#10003;</span> Insurance checklist template</li>
              <li><span>&#10003;</span> Claims documentation toolkit</li>
              <li><span>&#10003;</span> Policy comparison worksheet</li>
              <li><span>&#10003;</span> Lifetime updates included</li>
            </ul>

            <button className="btn btn--primary btn--large" onClick={handlePurchase}>
              <span className="btn__text">GET INSTANT ACCESS</span>
            </button>

            <p className="cta-section__guarantee">
              <span>&#128274;</span> 30-Day Money-Back Guarantee • Secure Checkout
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <span className="section-label">QUESTIONS?</span>
        <h2 className="section-title">STRAIGHT ANSWERS</h2>

        <div className="faq__grid">
          <div className="faq__item">
            <h4>Is this relevant to my trade?</h4>
            <p>Yes. Whether you're in roofing, HVAC, electrical, plumbing, or general contracting —
            the principles and strategies apply across all construction trades.</p>
          </div>
          <div className="faq__item">
            <h4>What format is the ebook?</h4>
            <p>PDF format, optimized for both desktop and mobile reading.
            Print it out or read on any device.</p>
          </div>
          <div className="faq__item">
            <h4>How quickly will I receive it?</h4>
            <p>Instantly. After purchase, you'll receive a download link immediately.
            No waiting, no shipping.</p>
          </div>
          <div className="faq__item">
            <h4>What if it's not for me?</h4>
            <p>30-day money-back guarantee, no questions asked.
            If it doesn't help your business, you pay nothing.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__main">
          <div className="footer__logo">
            <span className="nav__icon">&#9881;</span>
            <span>CONTRACTOR SHIELD</span>
          </div>
          <p className="footer__tagline">Insurance knowledge is business protection.</p>
        </div>
        <div className="footer__divider" />
        <p className="footer__attribution">
          Requested by @T1000_V2 · Built by @clonkbot
        </p>
      </footer>

      {/* Purchase Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setShowModal(false)}>&#10005;</button>
            <h3 className="modal__title">GET YOUR COPY</h3>
            <p className="modal__price">$47 <span>One-time payment</span></p>

            <form className="modal__form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! In a real implementation, this would process your payment.'); setShowModal(false); }}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="modal__input"
              />
              <button type="submit" className="btn btn--primary btn--full">
                <span className="btn__text">COMPLETE PURCHASE</span>
              </button>
            </form>

            <p className="modal__secure">
              <span>&#128274;</span> Secure checkout • Instant delivery
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
