import React from 'react';

const ServicesPage = () => {
  const services = [
    {
      title: 'Digital Trading Platform',
      description: 'Advanced B2B marketplace connecting chemical suppliers and buyers globally',
      features: [
        'Real-time price discovery and negotiation',
        'Automated order processing and tracking',
        'Secure payment processing with escrow protection',
        'Multi-language support in 12 languages',
        'Mobile app for iOS and Android',
        'Integration with ERP systems (SAP, Oracle)'
      ],
      benefits: [
        'Reduce procurement costs by up to 15%',
        'Complete transactions 70% faster',
        'Access to 15,000+ chemical products',
        'Connect with 850+ verified suppliers'
      ]
    },
    {
      title: 'Regulatory Compliance Services',
      description: 'Expert navigation of complex international chemical regulations',
      features: [
        'REACH registration and compliance support',
        'GHS classification and labeling',
        'Safety Data Sheet (SDS) creation and management',
        'Import/export documentation assistance',
        'Regulatory database access and monitoring',
        'Customs clearance support'
      ],
      benefits: [
        'Ensure 100% regulatory compliance',
        'Avoid costly delays and penalties',
        'Stay updated with regulation changes',
        'Expert guidance from certified professionals'
      ]
    },
    {
      title: 'Quality Assurance & Testing',
      description: 'Comprehensive quality control and analytical testing services',
      features: [
        'ISO 17025 certified laboratory network',
        'Certificate of Analysis (CoA) verification',
        'Third-party quality inspections',
        'Custom analytical testing protocols',
        'Quality dispute resolution services',
        'Supplier quality audit programs'
      ],
      benefits: [
        'Guarantee chemical purity and specifications',
        'Reduce quality-related disputes by 95%',
        'Access to global testing laboratories',
        'Comprehensive quality documentation'
      ]
    },
    {
      title: 'Supply Chain & Logistics',
      description: 'End-to-end supply chain management for chemical products',
      features: [
        'Global freight forwarding network',
        'Hazardous materials handling expertise',
        'Temperature-controlled transportation',
        'Real-time shipment tracking',
        'Warehouse and storage solutions',
        'Insurance and risk management'
      ],
      benefits: [
        'Ensure safe handling of hazardous materials',
        'Reduce logistics costs by up to 20%',
        'On-time delivery rate of 99.2%',
        'Complete supply chain visibility'
      ]
    },
    {
      title: 'Market Intelligence & Analytics',
      description: 'Data-driven insights for informed trading decisions',
      features: [
        'Real-time market price analytics',
        'Supply and demand forecasting',
        'Competitive intelligence reports',
        'Custom market research studies',
        'Price trend analysis and alerts',
        'Supplier performance benchmarking'
      ],
      benefits: [
        'Make informed purchasing decisions',
        'Optimize inventory management',
        'Identify new market opportunities',
        'Benchmark supplier performance'
      ]
    },
    {
      title: 'Custom Sourcing Solutions',
      description: 'Specialized procurement services for unique chemical requirements',
      features: [
        'Custom chemical synthesis coordination',
        'Specialty chemical sourcing',
        'Technical specification development',
        'Supplier qualification and validation',
        'Contract manufacturing arrangements',
        'Private label product development'
      ],
      benefits: [
        'Access to custom chemical solutions',
        'Reduced time-to-market for new products',
        'Expert technical support',
        'Flexible manufacturing arrangements'
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content animate-fade-up">
            <h1>Comprehensive Chemical Trading Services</h1>
            <p>From digital trading and regulatory compliance to quality assurance and logistics, we provide end-to-end solutions for your chemical procurement needs.</p>
            <button className="btn btn-primary btn-lg animate-fade-up delay-200">Schedule Consultation</button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          {services.map((service, index) => (
            <div key={index} className="service-section animate-fade-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="service-header animate-slide-left">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
              
              <div className="service-content animate-slide-right" style={{ animationDelay: `${index * 200 + 100}ms` }}>
                <div className="service-features">
                  <h3>Key Features</h3>
                  <ul>
                    {service.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="service-benefits">
                  <h3>Business Benefits</h3>
                  <ul>
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="service-actions animate-fade-up" style={{ animationDelay: `${index * 200 + 300}ms` }}>
                <button className="btn btn-primary">Learn More</button>
                <button className="btn btn-secondary">Request Demo</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support Section */}
      <section className="section bg-gray">
        <div className="container">
          <div className="support-grid">
            <div className="support-item animate-scale delay-100">
              <h3>24/7 Expert Support</h3>
              <p>Our team of chemical industry experts is available around the clock to assist with technical questions, regulatory compliance, and trading support.</p>
              <button className="btn btn-secondary">Contact Support</button>
            </div>
            
            <div className="support-item animate-scale delay-200">
              <h3>Training & Onboarding</h3>
              <p>Comprehensive training programs to help your team maximize the value of our platform and services.</p>
              <button className="btn btn-secondary">View Training</button>
            </div>
            
            <div className="support-item animate-scale delay-300">
              <h3>API Integration</h3>
              <p>Seamlessly integrate our services with your existing systems through our robust API and technical documentation.</p>
              <button className="btn btn-secondary">API Documentation</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="cta-content animate-fade-up">
            <h2>Ready to Transform Your Chemical Procurement?</h2>
            <p>Let our experts show you how our comprehensive services can streamline your chemical trading operations and reduce costs.</p>
            <div className="cta-actions animate-fade-up delay-200">
              <button className="btn btn-primary btn-lg">Get Started Today</button>
              <button className="btn btn-secondary btn-lg">Download Service Guide</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;