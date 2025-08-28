import React from 'react';

const ContactPage = () => {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content animate-fade-up">
            <h1>Contact Our Experts</h1>
            <p>Get in touch with our team of chemical trading specialists. We're here to help you streamline your procurement process and find the right chemical solutions.</p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-form-section animate-slide-left">
              <h2>Send Us a Message</h2>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input type="text" required />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input type="text" required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Company *</label>
                    <input type="text" required />
                  </div>
                  <div className="form-group">
                    <label>Job Title</label>
                    <input type="text" />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Industry *</label>
                  <select required>
                    <option value="">Select your industry</option>
                    <option value="pharmaceuticals">Pharmaceuticals</option>
                    <option value="chemicals">Chemical Manufacturing</option>
                    <option value="plastics">Plastics & Polymers</option>
                    <option value="paints">Paints & Coatings</option>
                    <option value="agriculture">Agriculture</option>
                    <option value="textiles">Textiles</option>
                    <option value="cosmetics">Cosmetics & Personal Care</option>
                    <option value="food">Food & Beverage</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>How can we help you? *</label>
                  <select required>
                    <option value="">Select inquiry type</option>
                    <option value="platform-demo">Request platform demo</option>
                    <option value="product-sourcing">Product sourcing inquiry</option>
                    <option value="supplier-onboarding">Supplier onboarding</option>
                    <option value="regulatory-support">Regulatory compliance support</option>
                    <option value="logistics-services">Logistics & shipping services</option>
                    <option value="api-integration">API integration</option>
                    <option value="general-inquiry">General inquiry</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Tell us about your chemical trading needs, specific products you're looking for, or any questions you have..."></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
              </form>
            </div>
            
            <div className="contact-info-section animate-slide-right">
              <div className="contact-info">
                <h3>Get in Touch</h3>
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Email</strong>
                    <p>info@cozchem.com</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Headquarters</strong>
                    <p>123 Chemical Plaza<br/>New York, NY 10001<br/>United States</p>
                  </div>
                </div>
              </div>
              
              <div className="office-hours">
                <h4>Business Hours</h4>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>8:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday</span>
                    <span>9:00 AM - 2:00 PM EST</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                  <div className="hours-note">
                    <p><strong>24/7 Emergency Support</strong> available for existing customers</p>
                  </div>
                </div>
              </div>
              
              <div className="regional-offices">
                <h4>Regional Offices</h4>
                <div className="office-list">
                  <div className="office-item">
                    <strong>Europe</strong>
                    <p>London, UK • Frankfurt, Germany</p>
                  </div>
                  <div className="office-item">
                    <strong>Asia Pacific</strong>
                    <p>Singapore • Shanghai, China</p>
                  </div>
                  <div className="office-item">
                    <strong>Latin America</strong>
                    <p>São Paulo, Brazil</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="section bg-gray">
        <div className="container">
          <div className="quick-contact animate-fade-up">
            <h2>Need Immediate Assistance?</h2>
            <div className="quick-contact-grid">
              <div className="quick-contact-item animate-scale delay-100">
                <div className="quick-icon">
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3>Live Chat</h3>
                <p>Chat with our experts in real-time</p>
                <button className="btn btn-primary">Start Chat</button>
              </div>
              
              <div className="quick-contact-item animate-scale delay-200">
                <div className="quick-icon">
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3>Call Us</h3>
                <p>Speak directly with a specialist</p>
                <button className="btn btn-primary">+1 (555) 123-4567</button>
              </div>
              
              <div className="quick-contact-item animate-scale delay-300">
                <div className="quick-icon">
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V6a2 2 0 012-2h2a2 2 0 012 2v1m-6 0h6m0 0v.5a2 2 0 002 2 2 2 0 002-2V7h-4z" />
                  </svg>
                </div>
                <h3>Schedule Demo</h3>
                <p>Book a personalized platform demo</p>
                <button className="btn btn-primary">Book Demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="faq-section animate-fade-up">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-grid">
              <div className="faq-item animate-fade-up delay-100">
                <h4>How do I get started on the platform?</h4>
                <p>Simply contact our onboarding team to schedule a demo and complete the verification process. We'll guide you through every step.</p>
              </div>
              
              <div className="faq-item animate-fade-up delay-200">
                <h4>What types of chemicals can I trade?</h4>
                <p>We support trading of industrial chemicals, specialty chemicals, pharmaceutical intermediates, and agrochemicals across all major categories.</p>
              </div>
              
              <div className="faq-item animate-fade-up delay-300">
                <h4>How do you ensure supplier verification?</h4>
                <p>All suppliers undergo rigorous verification including business registration, quality certifications, and compliance checks before joining our platform.</p>
              </div>
              
              <div className="faq-item animate-fade-up delay-400">
                <h4>Do you provide regulatory support?</h4>
                <p>Yes, our team includes regulatory experts who can assist with REACH compliance, SDS documentation, and international trade regulations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;