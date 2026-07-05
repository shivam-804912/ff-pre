import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                {/* <h3 className="hero-subtitle">
                    India's Biggest Gaming Championship
                </h3> */}

                <h1 className="hero-title">
                    FREE FIRE
                    <span> TOURNAMENT</span>
                </h1>

                <div className="hero-line"></div>

                <p className="hero-description">
                    Register now and compete with the best Free Fire players.
                    Exciting prizes, fair play and thrilling battles await you.
                </p>

                <div className="hero-buttons">

                    <Link to="/register" className="primary-btn">
                        PRE REGISTER
                    </Link>

                    <button className="secondary-btn">
                        LEARN MORE
                    </button>

                </div>

            </div>


        </section>
    );
}

export default Hero;