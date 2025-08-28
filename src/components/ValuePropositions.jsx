import React from 'react';

const ValuePropositions = () => {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center mb-8 animate-fade-up">
          <h2>Why Industry Leaders Choose COZ CHEM</h2>
          <p className="lead">
            Trusted by Fortune 500 chemical companies and manufacturers worldwide for mission-critical supply chain operations.
          </p>
        </div>
        
        <div className="grid grid-4" style={{ marginBottom: '5rem' }}>
          <div className="text-center animate-scale delay-100">
            <div className="hero-stat-number">
              15,000+
            </div>
            <div className="hero-stat-label">
              Chemical Products
            </div>
          </div>
          
          <div className="text-center animate-scale delay-200">
            <div className="hero-stat-number">
              850+
            </div>
            <div className="hero-stat-label">
              Verified Suppliers
            </div>
          </div>
          
          <div className="text-center animate-scale delay-300">
            <div className="hero-stat-number">
              45+
            </div>
            <div className="hero-stat-label">
              Countries Served
            </div>
          </div>
          
          <div className="text-center animate-scale delay-400">
            <div className="hero-stat-number">
              99.8%
            </div>
            <div className="hero-stat-label">
              Success Rate
            </div>
          </div>
        </div>
        
        <div className="grid grid-3">
          <div className="card animate-fade-up delay-100">
            <div className="card-icon">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
              </svg>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">Global Supply Network</h3>
              <p className="card-description">
                Connect with verified suppliers across 45+ countries. Access real-time inventory, competitive pricing, and direct manufacturer relationships.
              </p>
            </div>
            
            <ul className="feature-list">
              <li>Pre-qualified supplier network</li>
              <li>Real-time inventory tracking</li>
              <li>Volume-based pricing</li>
              <li>Direct manufacturer access</li>
            </ul>
          </div>
          
          <div className="card animate-fade-up delay-200">
            <div className="card-icon">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">Regulatory Excellence</h3>
              <p className="card-description">
                Navigate complex international regulations with expert guidance. Ensure full compliance across all jurisdictions.
              </p>
            </div>
            
            <ul className="feature-list">
              <li>REACH compliance support</li>
              <li>GHS classification assistance</li>
              <li>Import/export documentation</li>
              <li>Regulatory change monitoring</li>
            </ul>
          </div>
          
          <div className="card animate-fade-up delay-300">
            <div className="card-icon">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">Quality Assurance</h3>
              <p className="card-description">
                Verified chemical specifications, comprehensive testing, and quality certificates for every shipment you receive.
              </p>
            </div>
            
            <ul className="feature-list">
              <li>ISO 17025 certified testing</li>
              <li>Certificate of analysis</li>
              <li>Third-party verification</li>
              <li>Quality dispute resolution</li>
            </ul>
          </div>
        </div>
        
        <div className="text-center animate-fade-up delay-400" style={{ marginTop: '5rem' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h3 style={{ marginBottom: '1rem' }}>
              Ready to Optimize Your Chemical Supply Chain?
            </h3>
            <p className="text-secondary mb-6">
              Join thousands of chemical companies already benefiting from our comprehensive trading platform and expert support services.
            </p>
            <a href="/contact" className="btn btn-primary btn-lg">
              Start Your Free Trial
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;