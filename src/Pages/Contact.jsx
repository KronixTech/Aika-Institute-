import React from "react";
import "./Contact.css";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const ContactForm = () => {
  return (
    <>
      <Header />

      <div className="contact-container">
        {/* ✅ Left Section */}
        <div className="contact-left">
          <img src="Company.png" alt="Company Logo" />
          <h1>AIKA</h1>
          <h2>Contact Form</h2>
          <p className="title-text">
            Let’s talk <br /> on something <span>great</span> together
          </p>

          <div className="contact-info">
            <p>
              <FaEnvelope /> andreaDesign@gmail.com
            </p>
            <p>
              <FaPhone /> +34 123 456 789
            </p>

            {/* ✅ Address 1 */}
            <p>
              <FaMapMarkerAlt />{" "}
              <span>
                Head Office:  281, Obeysekarapura, Rajagiriya, Colombo
              </span>
            </p>

            {/* ✅ Address 2 */}
            <p>
              <FaMapMarkerAlt />{" "}
              <span>
                Branch Office:39/B,
Perumal Pattu,Thiruvallur-602024
              </span>
            </p>
          </div>

          <div className="social-icons">
            <FaLinkedin />
            <FaInstagram />
          </div>
        </div>

        {/* ✅ Right Section */}
        <div className="contact-right">
          <form>
            <p className="form-label">I’m interested in:</p>

            <div className="button-group">
              <button type="button" className="active">
                UX UI design
              </button>
              <button type="button">Web design</button>
              <button type="button">Design system</button>
              <button type="button">Graphic design</button>
              <button type="button">Other</button>
            </div>

            <div className="form-group">
              <label>Your name</label>
              <input type="text" placeholder="John Smith" />
            </div>

            <div className="form-group">
              <label>Your email</label>
              <input type="email" placeholder="email@gmail.com" />
            </div>

            <div className="form-group">
              <label>Your message</label>
              <textarea rows="4" placeholder="Write your message here..."></textarea>
            </div>

            <button className="send-btn" type="submit">
              Send message
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ContactForm;
