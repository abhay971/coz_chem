import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--text-primary)",
        color: "white",
        padding: "4rem 0 2rem",
      }}
    >
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: "3rem" }}>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <img
                src="/images/COZ_CHEM.png"
                alt="COZ CHEM Logo"
                className="footer-logo"
              />
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.8)",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
              }}
            >
              The world's leading digital platform for chemical trading,
              connecting suppliers and buyers globally with advanced technology
              and expert support.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <a
                href="#"
                style={{
                  width: "40px",
                  height: "40px",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="#"
                style={{
                  width: "40px",
                  height: "40px",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                marginBottom: "1rem",
                color: "white",
              }}
            >
              Solutions
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/services"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Digital Trading Platform
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/services"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Market Intelligence
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/services"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Supply Chain Solutions
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/services"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Quality Assurance
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Regulatory Compliance
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                marginBottom: "1rem",
                color: "white",
              }}
            >
              Products
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/products"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Industrial Chemicals
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/products"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Specialty Chemicals
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/products"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Pharmaceutical Chemicals
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/products"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Agrochemicals
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Custom Sourcing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                marginBottom: "1rem",
                color: "white",
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/about"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  About Us
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/about"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Leadership Team
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/contact"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Careers
                </Link>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <Link
                  to="/contact"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem" }}>
            © 2024 COZ CHEM. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a
              href="#"
              style={{
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              style={{
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Terms of Service
            </a>
            <a
              href="#"
              style={{
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
