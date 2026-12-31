
import { Link } from "react-router-dom";

import logo from "../../assets/images/logo/logo negro.png";

import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer__top">

        <Link to="/" className="footer__logo">
          <img src={logo} alt="viiisu logo" />
        </Link>

        <div className="footer__statement">
          <span>PHOTOGRAPHY / VISUALS</span>
          <p>Images that speak.</p>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          <Link to="/about">About ↗</Link>
          <a href="https://www.instagram.com/viiisu__/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </nav>

      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} viiisu</span>
        <span>All rights reserved.</span>
      </div>

    </footer>
  );
}

export default Footer;
