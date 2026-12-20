import React from "react";
import { Mail, Phone} from "lucide-react";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-brand">
        <h3>TRAVIZORHUB</h3>
        <span>Journey Simplified !!</span>
      </div>

      <div className="footer-copyright">
        <p>
          © {new Date().getFullYear()} TravizorHub.
          All Rights Reserved.
        </p>
      </div>

      <div className="footer-contact">
        <a href="mailto:travizorhub@mail.com">
          <Mail size={14} />
          travizorhub@mail.com
        </a>

        <a href="tel:+910000000000">
          <Phone size={14} />
          +91 XXXXX XXXXX
        </a>
      </div>

    </footer>
  );
}

export default Footer;