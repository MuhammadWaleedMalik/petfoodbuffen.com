"use client";

import React, { useState, useEffect } from 'react';

import Image from 'next/image';
import Link from 'next/link';

const AlnabiExportsHomePage = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    query: ''
  });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Category data
  const categories = [
    { id: 1, name: "Dog Food", slug: "dog-food", image: "https://alnabiexports.com/admin/Assets/uploaded-img/1759824513_natural-ear-flat.jpg" },
    { id: 2, name: "Frozen Meat", slug: "frozen-meat", image: "https://alnabiexports.com/admin/Assets/uploaded-img/1759742114_buffalo-forequarter-5.jpg" },
    { id: 3, name: "Omasum & Offal", slug: "omasum-offal", image: "https://alnabiexports.com/admin/Assets/uploaded-img/1759824095_omasum-min-1-scaled.jpg" },
    { id: 4, name: "Dry Guts", slug: "tendons-frozen-hock", image: "https://alnabiexports.com/admin/Assets/uploaded-img/1759742315_hock-ten-4.jpg" },
    { id: 5, name: "Tail Hairs", slug: "tail-hairs", image: "https://alnabiexports.com/admin/Assets/uploaded-img/1770995612_WhatsApp Image 2026-02-07 at 10.56.53 AM.jpeg" },
  ];

  // Certificates data
  const certificates = [
    { id: 1, name: "APEDA Registered", description: "Recognized by the Agricultural and Processed Food Products Export Development Authority (Govt. of India).", image: "https://alnabiexports.com/assets/image/cert-apeda.svg" },
    { id: 2, name: "ISO 9001:2015", description: "Certified Quality Management System ensuring consistent manufacturing processes and traceability.", image: "https://alnabiexports.com/assets/image/cert-iso.svg" },
    { id: 3, name: "HACCP Certified", description: "Hazard Analysis Critical Control Point system implemented to identify and manage food safety risks.", image: "https://alnabiexports.com/assets/image/cert-haccp.svg" },
    { id: 4, name: "FDA Registered", description: "Facility registered with the U.S. Food and Drug Administration for export to the United States market.", image: "https://alnabiexports.com/assets/image/cert-fda.svg" },
    { id: 5, name: "EU Standard", description: "Production meets strict European Union health and safety directives for animal-derived products.", image: "https://alnabiexports.com/assets/image/cert-eu.svg" },
    { id: 6, name: "GMP Certified", description: "Good Manufacturing Practices adhered to at every stage of the production line.", image: "https://alnabiexports.com/assets/image/cert-gmp.svg" },
  ];

  // Countries data
  const countries = [
    { code: "us", name: "United States" },
    { code: "gb", name: "United Kingdom" },
    { code: "de", name: "Germany" },
    { code: "au", name: "Australia" },
    { code: "ca", name: "Canada" },
    { code: "fr", name: "France" },
    { code: "nl", name: "Netherlands" },
    { code: "ae", name: "UAE" },
    { code: "sa", name: "Saudi Arabia" },
    { code: "eg", name: "Egypt" },
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Buffalo Hair Export and Import: Complete Global Trade Guide for Buyers and Suppliers",
      date: "February 19, 2026",
      excerpt: "Introduction to Buffalo Hair Trade\nBuffalo hair is a valuable natural raw material widely used across industries such as brush manufacturing. textile...",
      image: "https://alnabiexports.com/admin/Assets/uploaded-img/1771489590_Feature image.jpg",
      slug: "buffalo-hair-export-and-import-complete-global-trade-guide-for-buyers-and-suppliers"
    },
    {
      id: 2,
      title: "Premium Bully Sticks Wholesale Import Guide: USA & UK (2026)",
      date: "February 3, 2026",
      excerpt: "The Complete Guide to Importing Premium Bully Sticks from India to USA and UK Markets\nThe natural dog treat market is experiencing unprecedented grow...",
      image: "https://alnabiexports.com/admin/Assets/uploaded-img/1770112172_Bullysticks.jpg",
      slug: "premium-bully-sticks-wholesale-import-guide-usa-uk-2026"
    },
    {
      id: 3,
      title: "Navigating the Booming Southeast Asian Market: A B2B Guide to Dog Food Export Success",
      date: "November 17, 2025",
      excerpt: "The global pet food industry is experiencing unprecedented growth, and nowhere is this more evident than in Southeast Asia. For B2B players &ndash; in...",
      image: "https://pub-6bbef35fdb954ae5adb766f71728a4b6.r2.dev/blog-image-mi2mvxh0znoudg.png",
      slug: "exporting-dog-food-southeast-asia-b2b-guide"
    },
  ];

  // Why Choose Us data
  const whyChooseUs = [
    { id: 1, icon: "fas fa-handshake", title: "Trusted Brand Partnerships", description: "We work closely with established brands who purchase our premium dog food products and resell them." },
    { id: 2, icon: "fas fa-industry", title: "State-of-the-Art Processing Facilities", description: "Our modern processing plants are equipped with the latest technology to ensure optimal product quality and safety." },
    { id: 3, icon: "fas fa-truck", title: "Global Shipping Network", description: "We have a robust logistics network that delivers products efficiently to customers worldwide." },
    { id: 4, icon: "fas fa-award", title: "Quality Assurance & Certifications", description: "We adhere to stringent quality control measures and hold certifications such as HNQ and HACCP." },
    { id: 5, icon: "fas fa-users", title: "Experienced Team", description: "Our team of industry experts brings years of experience in pet food manufacturing and export." },
    { id: 6, icon: "fas fa-leaf", title: "Sustainable Practices", description: "We are committed to environmentally friendly practices throughout our production and supply chain." },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    // Simulate API call - replace with actual endpoint
    setTimeout(() => {
      setFormStatus({ type: 'success', message: 'Thank you! Your quote request has been submitted.' });
      setFormData({ name: '', phone: '', email: '', query: '' });
      setIsSubmitting(false);
      setTimeout(() => {
        setFormStatus({ type: '', message: '' });
        setShowQuoteModal(false);
      }, 3000);
    }, 1000);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowQuoteModal(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <>
      {/* Font Awesome & Bootstrap */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />

      <div id="top" className="bg-white home-page-wrapper">
        
        
        {/* Back to Top Button */}
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <i className="fas fa-chevron-up"></i>
        </button>

        {/* Quote Modal */}
        {showQuoteModal && (
          <div className="modal show d-block" tabIndex={-1} role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Get a Quote</h5>
                  <button type="button" className="btn-close" onClick={() => setShowQuoteModal(false)} aria-label="Close"></button>
                </div>
                <div className="modal-body">
                  {formStatus.message && (
                    <div className={`alert alert-${formStatus.type === 'success' ? 'success' : 'danger'}`}>
                      {formStatus.message}
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">First Name</label>
                      <input type="text" className="form-control" id="name" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label">Phone</label>
                      <input type="text" className="form-control" id="phone" value={formData.phone} onChange={handleInputChange} required />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input type="email" className="form-control" id="email" value={formData.email} onChange={handleInputChange} required />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="query" className="form-label">Query</label>
                      <textarea className="form-control" id="query" rows={3} value={formData.query} onChange={handleInputChange} required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Welcome / Hero Section */}
        <section className="welcome-section py-5" style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundAttachment: 'fixed',
          minHeight: '400px'
        }}>
          <div className="container h-100 d-flex align-items-center">
            <div className="row align-items-center g-4 w-100">
              <div className="col-md-12 text-center text-md-start">
                <h3 className="fw-bold mb-3 text-white">Welcome to petfoodbuffen.com</h3>
                <p className="lead mb-2 text-white">Premium Quality Meat & Pet Food Exports Worldwide</p>
                <p className="text-white mb-4 fs-5 d-none d-md-block">
                  We specialize in exporting high-quality buffalo meat, omasum, bully sticks, and premium dog food products to international markets. With strict quality controls and global compliance standards, we deliver excellence in every shipment.
                </p>
                <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
                  <a href="https://alnabiexports.com/contactus" className="btn btn-outline-light btn-lg px-5 py-3 text-white fw-semibold border-white">
                    Request a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Section */}
        <section className="category-section mt-4 py-5">
          <div className="container">
            <div className="row justify-content-center text-center">
              {categories.map(category => (
                <div key={category.id} className="col-6 col-sm-4 col-md-3 d-flex justify-content-center mb-4">
                  <a href={`category/${category.slug}`} className="category-link text-decoration-none">
                    <div className="image-wrapper mb-3">
                      <img src={category.image} alt={category.name} className="img-fluid rounded-circle" style={{ width: '150px', height: '150px', objectFit: 'cover' }} loading="lazy" />
                    </div>
                    <p className="category-name fw-semibold text-dark">{category.name}</p>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="page-section py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-5 mb-lg-0">
                <div className="about-content">
                  <h2 className="section-title text-start mb-4">About petfoodbuffen.com</h2>
                  <p className="lead">
                    Since 2010, petfoodbuffen.com has been a trusted name in premium pet food and meat export industry, delivering excellence across global markets.
                  </p>
                  <p>
                    We specialize in high-quality dog chews, frozen meat products, offal, and dried gut products. Our commitment to quality and safety has made us a preferred partner for pet food manufacturers worldwide.
                  </p>
                  <p>
                    With state-of-the-art processing facilities and stringent quality control measures, we ensure that every product meets international standards and exceeds customer expectations.
                  </p>
                  <div className="about-stats mt-4">
                    <div className="row">
                      <div className="col-4">
                        <div className="stat-item text-center">
                          <h3 className="stat-number fw-bold text-primary">16+</h3>
                          <p className="stat-label text-muted">Years Experience</p>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="stat-item text-center">
                          <h3 className="stat-number fw-bold text-primary">25+</h3>
                          <p className="stat-label text-muted">Countries</p>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="stat-item text-center">
                          <h3 className="stat-number fw-bold text-primary">100%</h3>
                          <p className="stat-label text-muted">Quality Assured</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about-image">
                  <img src="https://alnabiexports.com/assets/image/banner3.jpg" alt="Modern Food Processing Facility - petfoodbuffen.com" className="img-fluid rounded-lg w-100" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-choose-us" className="page-section py-5 bg-light">
          <div className="container">
            <div className="row text-center mb-5">
              <h2 className="section-title fw-bold">Why Choose petfoodbuffen.com?</h2>
              <p className="section-subtitle text-muted">
                We partner with leading brands in the US and globally, providing end-to-end solutions from manufacturing to Amazon-ready packaging.
              </p>
            </div>
            <div className="row">
              {whyChooseUs.map(item => (
                <div key={item.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="choose-card d-flex align-items-start p-4 bg-white rounded-3 shadow-sm h-100">
                    <div className="choose-icon flex-shrink-0 me-3">
                      <i className={`${item.icon} fa-2x text-primary`}></i>
                    </div>
                    <div className="choose-content">
                      <h3 className="choose-title fs-5 fw-bold mb-2">{item.title}</h3>
                      <p className="choose-description text-muted small">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section className="page-section certificates-section py-5">
          <div className="container">
            <div className="row text-center mb-5">
              <h2 className="section-title fw-bold">Our Certificates & Quality Assurance</h2>
              <p className="section-subtitle text-muted">
                Committed to maintaining the highest standards in food safety and quality through recognized certifications.
              </p>
            </div>
            <div className="row">
              {certificates.map(cert => (
                <div key={cert.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="certificate-card p-4 text-center bg-white rounded-3 shadow-sm h-100">
                    <div className="certificate-badge mb-3">
                      <img src={cert.image} alt={cert.name} className="img-fluid" style={{ height: '80px' }} loading="lazy" />
                    </div>
                    <h3 className="certificate-title fs-5 fw-bold mb-2">{cert.name}</h3>
                    <p className="certificate-description text-muted small">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Countries Export Section */}
        <section className="page-section countries-export-section py-5 bg-light">
          <div className="container">
            <div className="row text-center mb-5">
              <h2 className="section-title fw-bold">Countries Where We Export</h2>
              <p className="section-subtitle text-muted">
                Delivering premium quality products across global markets with reliable shipping and excellent customer service.
              </p>
            </div>
            <div className="row">
              <div className="carousel-wrapper overflow-hidden">
                <div className="carousel-track d-flex animate-scroll">
                  {[...countries, ...countries].map((country, idx) => (
                    <div key={idx} className="col-lg-3 col-md-4 col-sm-6 mb-4 country-item flex-shrink-0" style={{ width: '250px' }}>
                      <div className="country-card d-flex flex-column align-items-center p-3 bg-white rounded-3 shadow-sm">
                        <img src={`https://flagcdn.com/${country.code}.svg`} alt={`${country.name} Flag`} className="img-fluid" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                        <h4 className="country-name text-center mt-3 fs-6 fw-bold">{country.name}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="page-section py-5">
          <div className="container">
            <div className="row text-center mb-5">
              <h2 className="section-title fw-bold">Latest Blog Posts</h2>
              <p className="section-subtitle text-muted">
                Stay updated with industry insights, product updates, and pet nutrition tips from our experts.
              </p>
            </div>
            <div className="row">
              {blogPosts.map(blog => (
                <div key={blog.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="blog-card bg-white rounded-3 shadow-sm overflow-hidden h-100">
                    <div className="blog-image">
                      <img src={blog.image} alt={blog.title} className="img-fluid w-100" style={{ height: '200px', objectFit: 'cover' }} />
                    </div>
                    <div className="blog-content p-4">
                      <div className="blog-meta mb-2">
                        <span className="blog-date text-muted small"><i className="fas fa-calendar-alt me-2"></i>{blog.date}</span>
                      </div>
                      <h3 className="blog-title fs-6 fw-bold mb-2 line-clamp-2">{blog.title}</h3>
                      <p className="blog-excerpt text-muted small mb-3 line-clamp-3">{blog.excerpt}</p>
                      <a href={`blog/${blog.slug}`} className="blog-link text-primary text-decoration-none fw-semibold">Read More <i className="fas fa-arrow-right ms-2"></i></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <a href="ourblogs" className="btn btn-outline-primary btn-lg">
                <i className="fas fa-blog me-2"></i>View All Blog Posts
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="site-footer bg-dark text-white py-5">
          <div className="container">
            <div className="row">
              <div className="col-md-3 mb-4">
                <h3 className="fs-5 fw-bold mb-3">About Us</h3>
                <p className="small text-white-50">
                  AlnabiExports is a leading exporter of high-quality Dog Food, buffalo meat products and other products related with buffalo.
                </p>
                <div className="social-links d-flex gap-3">
                  <a href="https://www.linkedin.com/company/al-nabi-exports" className="text-white" aria-label="LinkedIn">
                    <i className="fab fa-linkedin fa-lg"></i>
                  </a>
                  <a href="https://wa.me/+919897400581" target="_blank" className="text-white" aria-label="WhatsApp">
                    <i className="fab fa-whatsapp fa-lg"></i>
                  </a>
                </div>
              </div>
              <div className="col-md-3 mb-4">
                <h3 className="fs-5 fw-bold mb-3">Quick Links</h3>
                <ul className="list-unstyled">
                  <li className="mb-2"><a href="https://alnabiexports.com/" className="text-white-50 text-decoration-none small">Home</a></li>
                  <li className="mb-2"><a href="https://alnabiexports.com/ourblogs" className="text-white-50 text-decoration-none small">Our Blogs</a></li>
                  <li className="mb-2"><a href="https://alnabiexports.com/aboutus" className="text-white-50 text-decoration-none small">About Us</a></li>
                  <li className="mb-2"><a href="https://alnabiexports.com/contactus" className="text-white-50 text-decoration-none small">Contact Us</a></li>
                </ul>
              </div>
              <div className="col-md-3 mb-4">
                <h3 className="fs-5 fw-bold mb-3">Contact</h3>
                <ul className="list-unstyled">
                  <li className="mb-2"><a href="mailto:contact@petfoodbuffen.invalid" className="text-white-50 text-decoration-none small">contact@petfoodbuffen.invalid</a></li>
                  <li className="mb-2"><a href="tel:12345678" className="text-white-50 text-decoration-none small">12345678</a></li>
                </ul>
              </div>
              <div className="col-md-3 mb-4">
                <h3 className="fs-5 fw-bold mb-3">Stay Updated</h3>
                <p className="small text-white-50">Follow our LinkedIn newsletter for updates and new products.</p>
                <a className="libutton btn btn-outline-light btn-sm" href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7417503295415480320" target="_blank" rel="noopener noreferrer">Subscribe on LinkedIn</a>
              </div>
            </div>
            <div className="footer-bottom mt-4 pt-4 text-center border-top border-secondary">
              <p className="small text-white-50 mb-2">© 2026 AlnabiExports. All rights reserved.</p>
              <div className="footer-bottom-links d-flex justify-content-center gap-3">
                <a href="https://alnabiexports.com/privacy-policy" className="text-white-50 text-decoration-none small">Privacy Policy</a>
                <a href="https://alnabiexports.com/terms-of-service" className="text-white-50 text-decoration-none small">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Floating WhatsApp Button */}
        <a href="https://wa.me/+919897400581?text=Hello%20AlnabiExports,%20I%20would%20like%20to%20inquire%20about%20your%20products" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <i className="fab fa-whatsapp fa-2x"></i>
        </a>

        <style jsx>{`
          .back-to-top {
            position: fixed;
            bottom: 100px;
            right: 25px;
            width: 45px;
            height: 45px;
            background: #4f8f87;
            color: white;
            border: none;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
          }
          .back-to-top.is-visible {
            opacity: 1;
          }
          .whatsapp-float {
            position: fixed;
            bottom: 25px;
            right: 25px;
            width: 60px;
            height: 60px;
            background: #25D366;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
            z-index: 9999;
            transition: all 0.3s ease;
            text-decoration: none;
          }
          .whatsapp-float:hover {
            background: #128C7E;
            transform: scale(1.1);
            color: white;
          }
          .whatsapp-float::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: #25D366;
            animation: whatsapp-pulse 2s infinite;
            z-index: -1;
          }
          @keyframes whatsapp-pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.5; }
            100% { transform: scale(1); opacity: 0; }
          }
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-250px * 10)); }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .line-clamp-3 {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          @media (max-width: 768px) {
            .whatsapp-float { width: 50px; height: 50px; }
            .back-to-top { bottom: 85px; }
          }
        `}</style>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('DOMContentLoaded', function() {
              const backToTopButton = document.querySelector('.back-to-top');
              const toggleVisibility = () => {
                if (window.scrollY > 300) {
                  backToTopButton.classList.add('is-visible');
                } else {
                  backToTopButton.classList.remove('is-visible');
                }
              };
              toggleVisibility();
              window.addEventListener('scroll', toggleVisibility);
            });
          `
        }} />
      </div>
    </>
  );
};

export default AlnabiExportsHomePage;