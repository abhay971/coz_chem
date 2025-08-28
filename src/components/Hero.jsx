import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className=" animate-fade-up">
            <h1>
              Global Chemical Trading{" "}
              <span className="highlight">Platform</span>
            </h1>
            <p className="lead">
              Connect with verified suppliers worldwide. Access 15,000+ chemical
              products, ensure regulatory compliance, and streamline procurement
              through our secure B2B marketplace.
            </p>

            <div className="hero-actions">
              <a href="/contact" className="btn btn-primary btn-lg">
                Start Trading
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a href="/products" className="btn btn-secondary btn-lg">
                View Products
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">15,000+</span>
                <span className="hero-stat-label">Chemical Products</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">850+</span>
                <span className="hero-stat-label">Verified Suppliers</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">45+</span>
                <span className="hero-stat-label">Countries</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-visual">
              {/* Main visual content */}
              <div className="visual-container">
                {/* Main content card */}
                <div className="main-card">
                  <div className="card-header">
                    <h3>Chemical Trading Hub</h3>
                    <div className="status-indicator">
                      <span className="live-dot"></span>
                      Live Market
                    </div>
                  </div>

                  <div className="metrics-row">
                    <div className="metric">
                      <div className="metric-value">15K+</div>
                      <div className="metric-label">Products</div>
                    </div>
                    <div className="metric">
                      <div className="metric-value">850+</div>
                      <div className="metric-label">Suppliers</div>
                    </div>
                    <div className="metric">
                      <div className="metric-value">45+</div>
                      <div className="metric-label">Countries</div>
                    </div>
                  </div>

                  <div className="chart-preview">
                    <svg width="100%" height="60" viewBox="0 0 200 60">
                      <polyline
                        fill="none"
                        stroke="#288EC2"
                        strokeWidth="2"
                        points="0,50 40,30 80,35 120,20 160,25 200,15"
                      />
                      <polyline
                        fill="none"
                        stroke="#F37E3A"
                        strokeWidth="2"
                        opacity="0.7"
                        points="0,45 40,40 80,25 120,30 160,15 200,20"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              {/* <div className="floating-badge badge-1">
                <div className="badge-content">
                  <div className="badge-icon-circle blue">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <span>99.8% Success Rate</span>
                </div>
              </div>

              <div className="floating-badge badge-2">
                <div className="badge-content">
                  <div className="badge-icon-circle orange">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <span>Premium Quality</span>
                </div>
              </div> */}

              {/* <div className="floating-badge badge-3">
                <div className="badge-content">
                  <div className="badge-icon-circle green">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>Global Network</span>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
