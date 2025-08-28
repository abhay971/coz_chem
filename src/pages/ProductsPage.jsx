import React from 'react';

const ProductsPage = () => {
  const productCategories = [
    {
      name: 'Basic Chemicals',
      description: 'Essential industrial chemicals for manufacturing processes',
      products: [
        { name: 'Sulfuric Acid', purity: '98%', cas: '7664-93-9', applications: ['Fertilizer production', 'Metal processing', 'Chemical synthesis'] },
        { name: 'Sodium Hydroxide', purity: '99%', cas: '1310-73-2', applications: ['Paper production', 'Soap manufacturing', 'Water treatment'] },
        { name: 'Hydrochloric Acid', purity: '37%', cas: '7647-01-0', applications: ['Steel pickling', 'pH control', 'Chemical processing'] },
        { name: 'Ammonia', purity: '99.5%', cas: '7664-41-7', applications: ['Fertilizer', 'Refrigeration', 'Chemical synthesis'] }
      ]
    },
    {
      name: 'Specialty Chemicals',
      description: 'High-performance chemicals for specific industrial applications',
      products: [
        { name: 'Titanium Dioxide', purity: '99.5%', cas: '13463-67-7', applications: ['Paints & coatings', 'Plastics', 'Paper'] },
        { name: 'Silicon Carbide', purity: '98%', cas: '409-21-2', applications: ['Abrasives', 'Refractories', 'Electronics'] },
        { name: 'Polyethylene Glycol', purity: '99%', cas: '25322-68-3', applications: ['Pharmaceuticals', 'Cosmetics', 'Industrial lubricants'] },
        { name: 'Activated Carbon', grade: 'Industrial', applications: ['Water purification', 'Air filtration', 'Gold recovery'] }
      ]
    },
    {
      name: 'Pharmaceutical Chemicals',
      description: 'Active pharmaceutical ingredients and pharmaceutical intermediates',
      products: [
        { name: 'Ascorbic Acid (Vitamin C)', purity: '99.5%', cas: '50-81-7', applications: ['Nutritional supplements', 'Food preservation', 'Pharmaceuticals'] },
        { name: 'Citric Acid', purity: '99.5%', cas: '77-92-9', applications: ['Food & beverage', 'Pharmaceuticals', 'Cleaning products'] },
        { name: 'Lactose Monohydrate', purity: '99%', cas: '64044-51-5', applications: ['Pharmaceutical excipient', 'Tablet formulation', 'Capsule filling'] },
        { name: 'Magnesium Stearate', purity: '98%', cas: '557-04-0', applications: ['Pharmaceutical lubricant', 'Tablet manufacturing', 'Capsule production'] }
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content animate-fade-up">
            <h1>Chemical Products Catalog</h1>
            <p>Browse our comprehensive catalog of industrial chemicals, specialty chemicals, and pharmaceutical ingredients from verified global suppliers.</p>
            <div className="search-bar animate-fade-up delay-200">
              <input type="text" placeholder="Search by product name, CAS number, or application..." className="form-input" />
              <button className="btn btn-primary">Search</button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section">
        <div className="container">
          {productCategories.map((category, index) => (
            <div key={index} className="product-category-section animate-fade-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="category-header animate-slide-left">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>
              
              <div className="products-grid">
                {category.products.map((product, idx) => (
                  <div key={idx} className="product-card animate-scale" style={{ animationDelay: `${(idx + 1) * 100}ms` }}>
                    <div className="product-header">
                      <h3>{product.name}</h3>
                      <div className="product-specs">
                        {product.purity && <span className="spec">Purity: {product.purity}</span>}
                        {product.grade && <span className="spec">Grade: {product.grade}</span>}
                        {product.cas && <span className="cas">CAS: {product.cas}</span>}
                      </div>
                    </div>
                    
                    <div className="product-applications">
                      <h4>Applications:</h4>
                      <ul>
                        {product.applications.map((app, appIdx) => (
                          <li key={appIdx}>{app}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="product-actions">
                      <button className="btn btn-primary">Request Quote</button>
                      <button className="btn btn-secondary">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gray">
        <div className="container">
          <div className="cta-content animate-fade-up">
            <h2>Need a Custom Chemical Solution?</h2>
            <p>Our sourcing specialists can help you find any chemical product worldwide, including custom synthesis and specialty formulations.</p>
            <div className="cta-actions animate-fade-up delay-200">
              <button className="btn btn-primary btn-lg">Contact Sourcing Team</button>
              <button className="btn btn-secondary btn-lg">Download Product Catalog</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;