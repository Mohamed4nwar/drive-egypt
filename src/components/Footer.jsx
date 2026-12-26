
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <Link to="/" className="logo footer-logo">
            DRIVE<span>EGYPT</span>
          </Link>
          <p>Your journey starts here. Premium car rentals across Egypt.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/cars">Our Cars</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Cairo, Egypt</p>
          <p>+20 100 000 0000</p>
          <p>info@driveegypt.com</p>
        </div>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Drive Egypt. All rights reserved.
      </div>
    </footer>
  );
}
