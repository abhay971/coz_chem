import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Digital Trading Platform',
      description: 'Advanced B2B marketplace connecting chemical suppliers and buyers globally with real-time pricing and secure transactions.',
      features: ['Real-time price discovery', 'Secure payment processing', 'Automated compliance', 'Mobile trading app']
    },
    {
      title: 'Quality Assurance',
      description: 'Comprehensive quality control with ISO-certified testing facilities and complete chain of custody documentation.',
      features: ['ISO 17025 certified labs', 'Third-party verification', 'Certificate of analysis', 'Quality guarantees']
    },
    {
      title: 'Regulatory Compliance',
      description: 'Expert navigation of international chemical regulations including REACH, GHS, and regional requirements.',
      features: ['REACH registration', 'GHS safety data sheets', 'Customs documentation', 'Regulatory monitoring']
    },
    {
      title: 'Supply Chain Solutions',
      description: 'End-to-end logistics management for chemical products with specialized handling and tracking.',
      features: ['Hazmat transportation', 'Real-time tracking', 'Warehouse solutions', 'Risk management']
    },
    {
      title: 'Market Intelligence',
      description: 'Data-driven insights and analytics to optimize chemical procurement and trading decisions.',
      features: ['Price analytics', 'Market forecasting', 'Competitive intelligence', 'Custom research']
    },
    {
      title: 'Expert Support',
      description: '24/7 support from chemical industry specialists providing technical guidance and trading assistance.',
      features: ['Technical expertise', 'Trading support', 'Account management', 'Training programs']
    }
  ];

  const icons = [
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>,
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>,
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>,
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M9 1v4" />
    </svg>,
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>,
    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 110 19.5 9.75 9.75 0 010-19.5zm0 4.5a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5z" />
    </svg>
  ];

  return (
    <section className="section bg-gray">
      <div className="container">
        <div className="text-center mb-8 animate-fade-up">
          <h2>Complete Trading Solutions</h2>
          <p className="lead">
            Everything you need to trade chemicals safely, efficiently, and profitably on a global scale.
          </p>
        </div>
        
        <div className="grid grid-3">
          {services.map((service, index) => {
            const iconColors = ['orange', 'blue', 'green', 'orange', 'blue', 'green'];
            const delays = ['delay-100', 'delay-200', 'delay-300', 'delay-400', 'delay-500', 'delay-600'];
            return (
            <div key={index} className={`card animate-fade-up ${delays[index]}`}>
              <div className={`card-icon ${iconColors[index]}`}>
                {icons[index]}
              </div>
              
              <div className="card-header">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-description">{service.description}</p>
              </div>
              
              <ul className="feature-list mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              
              <a href="/services" className="btn btn-secondary">
                Learn More
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          );})}
        </div>

        <div className="text-center animate-fade-up delay-600" style={{ marginTop: '4rem' }}>
          <a href="/contact" className="btn btn-primary btn-lg">
            Get Started Today
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;