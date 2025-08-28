import React from 'react';

const ProductCategories = () => {
  const categories = [
    {
      title: 'Industrial Chemicals',
      description: 'Essential chemicals for manufacturing and industrial processes worldwide',
      count: '5,200+',
      examples: ['Sulfuric Acid', 'Sodium Hydroxide', 'Hydrochloric Acid', 'Ammonia'],
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: 'Specialty Chemicals',
      description: 'High-performance chemicals for advanced applications and specific industries',
      count: '3,800+',
      examples: ['Catalysts', 'Surfactants', 'Advanced Polymers', 'Specialty Coatings'],
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      title: 'Pharmaceutical Chemicals',
      description: 'Active pharmaceutical ingredients and high-purity intermediates',
      count: '2,100+',
      examples: ['APIs', 'Excipients', 'Fine Chemicals', 'Custom Synthesis'],
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: 'Agrochemicals',
      description: 'Crop protection chemicals and agricultural enhancement solutions',
      count: '1,900+',
      examples: ['Herbicides', 'Insecticides', 'Fungicides', 'Plant Growth Regulators'],
      icon: (
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
      )
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-8 animate-fade-up">
          <h2>Chemical Product Categories</h2>
          <p className="lead">
            Access thousands of verified chemical products across major industrial categories with competitive pricing and quality guarantees.
          </p>
        </div>
        
        <div className="grid grid-2">
          {categories.map((category, index) => {
            const iconColors = ['orange', 'blue', 'green', 'orange'];
            const animations = ['animate-slide-left', 'animate-slide-right', 'animate-slide-left', 'animate-slide-right'];
            const delays = ['delay-100', 'delay-200', 'delay-300', 'delay-400'];
            return (
            <div key={index} className={`card ${animations[index]} ${delays[index]}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div className={`card-icon ${iconColors[index]}`}>
                  {category.icon}
                </div>
                <span style={{ 
                  background: 'var(--primary)', 
                  color: 'white', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '1rem', 
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>
                  {category.count}
                </span>
              </div>
              
              <div className="card-header">
                <h3 className="card-title">{category.title}</h3>
                <p className="card-description">{category.description}</p>
              </div>
              
              <div className="mb-6">
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  Popular Products:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {category.examples.map((example, idx) => (
                    <span key={idx} style={{
                      background: 'var(--bg-muted)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      fontWeight: '500'
                    }}>
                      {example}
                    </span>
                  ))}
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a href="/products" className="btn btn-primary" style={{ flex: '1' }}>
                  Browse Products
                </a>
                <a href="/contact" className="btn btn-secondary">
                  Get Quote
                </a>
              </div>
            </div>
          );})}
        </div>
        
        <div className="text-center animate-fade-up delay-500" style={{ marginTop: '5rem' }}>
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h3>Need Custom Chemical Solutions?</h3>
            <p className="text-secondary mb-6">
              Our sourcing specialists can help you find any chemical product worldwide, including custom synthesis and specialty formulations.
            </p>
            <a href="/contact" className="btn btn-primary btn-lg">
              Contact Sourcing Team
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;