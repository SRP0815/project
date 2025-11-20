import React from "react";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div>
          © {new Date().getFullYear()} SRP
        </div>
        <div>
          <a href="mailto:your.email@example.com">your.email@example.com</a>
        </div>
      </div>
    </footer>
  );
}
