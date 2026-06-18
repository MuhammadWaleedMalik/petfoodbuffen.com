"use client";

import React, { useState, FormEvent, useEffect } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    grecaptcha: any;
  }
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });

  // Load reCAPTCHA script
  useEffect(() => {
    // Add reCAPTCHA script if not already present
    if (!document.querySelector('#recaptcha-script')) {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js';
      script.async = true;
      script.defer = true;
      script.id = 'recaptcha-script';
      document.head.appendChild(script);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id === 'name-input' ? 'name' : 
       e.target.id === 'email-input' ? 'email' :
       e.target.id === 'subject-input' ? 'phone' : 'message']: e.target.value
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Get reCAPTCHA response
    const recaptchaResponse = window.grecaptcha?.getResponse();
    if (!recaptchaResponse) {
      setSubmitStatus({
        type: 'error',
        message: 'Please complete the reCAPTCHA verification.'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: recaptchaResponse
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.'
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
        // Reset reCAPTCHA
        if (window.grecaptcha) {
          window.grecaptcha.reset();
        }
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.'
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <section id="contact">
        <div id="contact-header">
          <h1 id="contact-title">Contact Us</h1>
          <p id="contact-subtitle">We'd love to hear from you. Get in touch with us!</p>
        </div>

        <div id="contact-container">
          {/* Details Section */}
          <div id="contact-details">
            <h2 id="details-title">Get In Touch</h2>

            <div className="detail-item">
              <i className="fas fa-map-marker-alt detail-icon" id="address-icon"></i>
              <div className="detail-content">
                <h3>Address</h3>
                <p id="contact-address">
                  Sajni nankar, bilaspur gate, chungi, Rampur,
                  Off 42-A-Zayarat-Halke-Wali-Sadar-Rampur,
                  Uttar Pradesh-244901. (INDIA)
                </p>
              </div>
            </div>

            <div className="detail-item">
              <i className="fas fa-envelope detail-icon" id="email-icon"></i>
              <div className="detail-content">
                <h3>Email</h3>
                <p id="contact-email">support@alnabiexports.com</p>
              </div>
            </div>

            <div className="detail-item">
              <i className="fas fa-phone detail-icon" id="phone-icon"></i>
              <div className="detail-content">
                <h3>Phone</h3>
                <p id="contact-phone">+91 989-740-0581</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div id="contact-form-section">
            <h2 id="form-title">Send us a Message</h2>

            {submitStatus.type && (
              <div className={`alert ${submitStatus.type === 'success' ? 'alert-success' : 'alert-danger'}`}>
                {submitStatus.message}
              </div>
            )}

            <form id="contact-form" method="post" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name-input">Name</label>
                <input
                  type="text"
                  id="name-input"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email-input">Email</label>
                <input
                  type="email"
                  id="email-input"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject-input">Phone</label>
                <input
                  type="text"
                  id="subject-input"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message-input">Message</label>
                <textarea
                  id="message-input"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* reCAPTCHA Widget */}
              <div className="form-group">
                <div
                  className="g-recaptcha"
                  data-sitekey="6LfcwPkrAAAAAIN5U3Bbg3sWLR9RE_sbvLs89J6Z"
                ></div>
              </div>

              <div className="form-group">
                <input
                  type="submit"
                  name="submit"
                  id="submit-button"
                  value={isSubmitting ? 'Sending...' : 'Send Message'}
                  disabled={isSubmitting}
                />
              </div>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        #contact {
          padding: 4rem 2rem;
          background-color: #f9f9f9;
        }

        #contact-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        #contact-title {
          font-size: 2.5rem;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        #contact-subtitle {
          font-size: 1rem;
          color: #666;
        }

        #contact-container {
          display: flex;
          flex-wrap: wrap;
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        #contact-details {
          flex: 1;
          min-width: 280px;
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        #details-title {
          font-size: 1.8rem;
          color: #2c3e50;
          margin-bottom: 2rem;
          position: relative;
        }

        #details-title:after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60px;
          height: 3px;
          background: #d4a373;
        }

        .detail-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          align-items: flex-start;
        }

        .detail-icon {
          font-size: 1.5rem;
          color: #d4a373;
          margin-top: 0.25rem;
        }

        .detail-content h3 {
          font-size: 1.1rem;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .detail-content p {
          color: #666;
          line-height: 1.6;
        }

        #contact-address {
          max-width: 300px;
        }

        #contact-form-section {
          flex: 1;
          min-width: 280px;
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        #form-title {
          font-size: 1.8rem;
          color: #2c3e50;
          margin-bottom: 2rem;
          position: relative;
        }

        #form-title:after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60px;
          height: 3px;
          background: #d4a373;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #2c3e50;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #d4a373;
          box-shadow: 0 0 0 2px rgba(212, 163, 115, 0.2);
        }

        .form-group textarea {
          min-height: 120px;
          resize: vertical;
        }

        #submit-button {
          background: #d4a373;
          color: white;
          border: none;
          padding: 0.75rem 2rem;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
        }

        #submit-button:hover {
          background: #b8865a;
          transform: translateY(-2px);
        }

        #submit-button:disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
        }

        .alert {
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }

        .alert-success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .alert-danger {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        /* Google reCAPTCHA styling */
        .g-recaptcha {
          transform: scale(0.92);
          transform-origin: left;
        }

        @media (max-width: 768px) {
          #contact {
            padding: 2rem 1rem;
          }

          #contact-title {
            font-size: 2rem;
          }

          #contact-details,
          #contact-form-section {
            padding: 1.5rem;
          }

          .g-recaptcha {
            transform: scale(0.85);
          }
        }
      `}</style>
    </>
  );
}