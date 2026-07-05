import Logo from "../../assets/logo.png";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scroll, setScroll] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            setScroll(window.scrollY > 50);

        };

        window.addEventListener("scroll", handleScroll);

        return () => {

            window.removeEventListener("scroll", handleScroll);

        };

    }, []);

    return (

        <nav className={scroll ? "navbar active" : "navbar"}>

            {/* ================= LOGO ================= */}

            <div className="logo">

                <img
                    src={Logo}
                    alt="Game Of Skill"
                />

                <div className="logo-text">

                    <h2>GAME OF SKILL</h2>

                    <span>FREE FIRE TOURNAMENT</span>

                </div>

            </div>

            {/* ================= NAV LINKS ================= */}

            <ul className={menuOpen ? "nav-links open" : "nav-links"}>

                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <a href="#">Tournament</a>
                </li>

                <li>
                    <a href="#">FAQ</a>
                </li>

                <li>
                    <a href="#">Contact</a>
                </li>

            </ul>

            {/* ================= RIGHT BUTTONS ================= */}

            <div className="nav-buttons">

                <Link
                    to="/register"
                    className="register-btn"
                >
                    Pre Register
                </Link>

                <Link
                    to="/admin"
                    className="admin-btn"
                >
                    Admin Panel
                </Link>

            </div>

            {/* ================= MOBILE MENU ================= */}

            <div
                className="menu-icon"
                onClick={() => setMenuOpen(!menuOpen)}
            >

                {menuOpen ? <FaTimes /> : <FaBars />}

            </div>

        </nav>

    );

}

export default Navbar;