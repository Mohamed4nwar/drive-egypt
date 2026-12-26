
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">GET IN TOUCH</span>
      <h1>Contact Us</h1>
      <p>Have a question? We'd love to hear from you.</p>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Let's Talk</h2>
          <p>📍 Cairo, Egypt</p>
          <p>📞 +20 100 000 0000</p>
          <p>✉ info@driveegypt.com</p>
          <a
            className="primary-button"
            href="https://wa.me/201000000000"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="confirmation">
              <h2>Message Received!</h2>
              <p>This is a demonstration. No message was sent to a server.</p>
              <button type="button" className="text-link"
                onClick={() => setSubmitted(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="field">
                <label>Your Name</label>
                <input placeholder="Full name" required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="Email address" required />
              </div>
              <div className="field">
                <label>Message</label>
                <textarea rows="5" placeholder="How can we help?" required />
              </div>
              <button className="primary-button full-button" type="submit">
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
