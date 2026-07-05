import "./Footer.css";
import Logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

import {
    FaFacebookF,
    FaInstagram,
    FaDiscord,
    FaYoutube,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-about">

                    <img src={Logo} alt="Logo" />

                    <h2>GAME OF SKILL</h2>

                    <p>

                        India's biggest Free Fire Tournament platform.
                        Register now, compete with top players,
                        and win exciting prizes.

                    </p>

                </div>

                <div className="footer-links">

                    <h3>Quick Links</h3>

                    <Link to="/register">Pre Register</Link>

                    <Link to="/tournaments">Tournaments</Link>

                    <Link to="/contact">Contact</Link>

                    <Link to="/faq">FAQ</Link>

                </div>

                <div className="footer-contact">

                    <h3>Contact</h3>

                    <p><FaPhoneAlt /> +91 XXXXX XXXXX</p>

                    <p><FaEnvelope /> support@goskill.com</p>

                    <p><FaMapMarkerAlt /> India</p>

                </div>

            </div>

            <div className="footer-social">

                <a href="#"><FaFacebookF /></a>

                <a href="#"><FaInstagram /></a>

                <a href="#"><FaDiscord /></a>

                <a href="#"><FaYoutube /></a>

            </div>

            <div className="footer-bottom">

                © 2026 Game Of Skill. All Rights Reserved.

            </div>

        </footer>

    );
}

export default Footer;