import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export default function ContactPage() {
  const { content, openWhatsApp } = useSiteContent();
  const { brand } = content;

  const [name, setName] = useState('');
  const [type, setType] = useState('Home / Villa Lighting');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello ${brand.name}! My name is ${name.trim()}.\nRequirement: ${type}${
      message.trim() ? `\nDetails: ${message.trim()}` : ''
    }`;
    openWhatsApp(text);
  };

  return (
    <main className="contact-section">
      <div className="section-container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{ color: '#5e554e' }}>
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Contact</span>
        </nav>

        <div className="contact-grid" style={{ marginTop: '1.5rem' }}>
          <div className="contact-info">
            <span className="micro-label">VISIT OUR SHOWROOM</span>
            <h1 className="section-title">Contact {brand.name}</h1>
            <p className="contact-lead">
              Visit our Troop Bazar flagship showroom in Hyderabad or send your lighting &amp;
              electrical requirements directly to our WhatsApp desk.
            </p>

            <ul className="contact-list">
              <li>
                <span className="c-label">Showroom Address</span>
                <span>{brand.location}</span>
              </li>
              <li>
                <span className="c-label">Phone / WhatsApp</span>
                <a href={`tel:${brand.phone.replace(/\s+/g, '')}`}>{brand.phone}</a>
              </li>
              <li>
                <span className="c-label">Instagram</span>
                <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer">
                  {brand.instagramHandle}
                </a>
              </li>
              <li>
                <span className="c-label">Directions</span>
                <a
                  href="https://maps.app.goo.gl/imECEbCyUfWWj43V6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ color: '#b26334' }}
                >
                  Open in Google Maps →
                </a>
              </li>
            </ul>
          </div>

          <form className="inquiry-card" onSubmit={handleSubmit}>
            <h3>Send an Enquiry</h3>
            <p>Opens WhatsApp directly with your details prefilled.</p>
            <div className="form-group">
              <label htmlFor="contactName">Your Name</label>
              <input
                id="contactName"
                type="text"
                placeholder="e.g. Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contactType">Requirement Type</label>
              <select
                id="contactType"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Home / Villa Lighting">Home / Villa Lighting</option>
                <option value="Chandeliers & Decorative">Chandeliers &amp; Decorative</option>
                <option value="Commercial / Office Project">Commercial / Office Project</option>
                <option value="Wholesale Electricals">Wholesale Electricals</option>
                <option value="Showroom Visit">Showroom Visit</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="contactMsg">Message / Product Interest</label>
              <textarea
                id="contactMsg"
                rows={4}
                placeholder="Tell us what fixtures, fans, switches, or quantities you need..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-submit">
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
