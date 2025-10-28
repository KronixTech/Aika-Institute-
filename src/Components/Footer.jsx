import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Left Section */}
        <div className="footer-left">
          <img src="Company.png" alt="Logo" className="footer-logo" />

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          </div>
        </div>

        {/* Center Section */}
        <div className="footer-center">
          <h4>Site Map</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/blog">Course</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Right Section — Office Addresses side by side */}
        <div className="footer-right">
          <div className="address-container">
            <div className="address-block">
              <h4>India Office</h4>
              <p>
              Aika<br />
                No: 39/B Golden Avenue,<br />
                Perumal Pattu,Thiruvallur –602024<br />
                📞 +91 98765 43210
              </p>
            </div>

            <div className="address-block">
              <h4>Sri Lanka Office</h4>
              <p>
                Aika.<br />
                281, Obeysekarapura, Rajagiriya, Colombo,<br />
                 📞 +94 77 123 4567 <br />
               
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © 2025 Aika — All rights reserved.{" "}
          <a
            href="https://kronixtech.in"
            target="_blank"
            rel="noopener noreferrer"
            className="powered-by"
          >
            Powered by <strong>Kronix Tech</strong>
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
