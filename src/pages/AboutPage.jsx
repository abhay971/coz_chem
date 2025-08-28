import React from 'react';

const AboutPage = () => {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content animate-fade-up">
            <h1>About COZ CHEM</h1>
            <p>Leading the digital transformation of global chemical trading with advanced technology, regulatory expertise, and unmatched industry knowledge.</p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div className="two-column-layout">
            <div className="content-column animate-slide-left">
              <h2>Transforming Chemical Trading Since 2018</h2>
              <p>Founded by industry veterans with over 50 years of combined experience in chemical manufacturing and trading, COZ CHEM was created to solve the inefficiencies and complexities of traditional chemical procurement.</p>
              
              <p>We recognized that the chemical industry needed a modern, digital-first approach to connect buyers and suppliers globally while ensuring complete regulatory compliance and quality assurance.</p>
              
              <p>Today, we serve over 2,500 companies across 45+ countries, facilitating millions of dollars in chemical transactions monthly through our secure, transparent platform.</p>
            </div>
            <div className="stats-column animate-slide-right">
              <div className="stat-item animate-scale delay-100">
                <div className="stat-number">2,500+</div>
                <div className="stat-label">Active Companies</div>
              </div>
              <div className="stat-item animate-scale delay-200">
                <div className="stat-number">45+</div>
                <div className="stat-label">Countries Served</div>
              </div>
              <div className="stat-item animate-scale delay-300">
                <div className="stat-number">$500M+</div>
                <div className="stat-label">Annual Trade Volume</div>
              </div>
              <div className="stat-item animate-scale delay-400">
                <div className="stat-number">99.8%</div>
                <div className="stat-label">Transaction Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section bg-gray">
        <div className="container">
          <div className="section-header animate-fade-up">
            <h2>Our Mission & Values</h2>
            <p>Driving innovation in chemical trading while maintaining the highest standards of safety, quality, and environmental responsibility.</p>
          </div>
          
          <div className="values-grid">
            <div className="value-card animate-fade-up delay-100">
              <div className="value-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Safety First</h3>
              <p>Every transaction prioritizes safety with comprehensive hazard assessment, proper documentation, and regulatory compliance.</p>
            </div>
            
            <div className="value-card animate-fade-up delay-200">
              <div className="value-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3>Innovation</h3>
              <p>Leveraging cutting-edge technology to streamline chemical procurement and improve supply chain efficiency.</p>
            </div>
            
            <div className="value-card animate-fade-up delay-300">
              <div className="value-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <h3>Global Network</h3>
              <p>Building bridges between chemical suppliers and buyers worldwide through our comprehensive trading platform.</p>
            </div>
            
            <div className="value-card animate-fade-up delay-400">
              <div className="value-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3>Environmental Responsibility</h3>
              <p>Promoting sustainable chemical practices and supporting the transition to green chemistry solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <div className="section-header animate-fade-up">
            <h2>Leadership Team</h2>
            <p>Industry experts with decades of experience in chemical manufacturing, trading, and regulatory compliance.</p>
          </div>
          
          <div className="team-grid">
            <div className="team-member animate-scale delay-100">
              <div className="member-photo"></div>
              <h3>Dr. Sarah Chen</h3>
              <p className="member-title">Chief Executive Officer</p>
              <p>Former VP of Global Procurement at BASF with 20+ years in chemical trading and supply chain management.</p>
            </div>
            
            <div className="team-member animate-scale delay-200">
              <div className="member-photo"></div>
              <h3>Michael Rodriguez</h3>
              <p className="member-title">Chief Technology Officer</p>
              <p>Ex-Google engineer specializing in marketplace platforms and chemical industry digitization.</p>
            </div>
            
            <div className="team-member animate-scale delay-300">
              <div className="member-photo"></div>
              <h3>Dr. James Liu</h3>
              <p className="member-title">Head of Regulatory Affairs</p>
              <p>Former regulatory consultant with expertise in REACH, GHS, and international chemical compliance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gray">
        <div className="container">
          <div className="cta-content animate-fade-up">
            <h2>Ready to Join Our Network?</h2>
            <p>Connect with thousands of verified chemical suppliers and buyers on the world's most trusted trading platform.</p>
            <div className="cta-actions animate-fade-up delay-200">
              <button className="btn btn-primary btn-lg">Start Trading</button>
              <button className="btn btn-secondary btn-lg">Schedule Demo</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;