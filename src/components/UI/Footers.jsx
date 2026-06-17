import { NavLink } from "react-router-dom";

export const Footers = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand & About */}
        <div className="footer-brand">
          <h2>Wanderlust</h2>
          <p>Your gateway to amazing journeys. Explore, discover, and create memories around the world.</p>
        </div>

        {/* Explore */}
        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/destinations">Destinations</NavLink></li>
            <li><NavLink to="/tours">Tours</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-links">
          <h3>Support</h3>
          <ul>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
            <li><NavLink to="/faq">FAQ</NavLink></li>
            <li><NavLink to="/privacy">Privacy Policy</NavLink></li>
            <li><NavLink to="/terms">Terms & Conditions</NavLink></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: <a href="mailto:info@wanderlust.com">info@wanderlust.com</a></p>
          <p>Phone: <a href="tel:+919876543210">+91 9876543210</a></p>
          <p>Location: Mumbai, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ExploreWorl • Crafted with ❤️ by Travel Enthusiasts</p>
      </div>

    </footer>
  );
};