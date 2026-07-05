import "./Register.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    FaArrowLeft,
    FaUser,
    FaEnvelope,
    FaGamepad,
    FaPhoneAlt,
    FaCalendarAlt,
    FaStar,
    FaShieldAlt,
    FaTrophy,
} from "react-icons/fa";

function Register() {

    const [formData, setFormData] = useState({
        fullName: "",
        dob: "",
        email: "",
        inGameName: "",
        uid: "",
        level: "",
        phone: "",
        otp: "",
        acceptedRules: false,
    });

    const [errors, setErrors] = useState({});
    function validateForm() {

        let newErrors = {};

        // Full Name
        if (formData.fullName.trim() === "") {
            newErrors.fullName = "Please enter your full name.";
        } else if (formData.fullName.trim().length < 3) {
            newErrors.fullName = "Name must be at least 3 characters.";
        }

        // Date of Birth
        if (formData.dob === "") {
            newErrors.dob = "Please select your date of birth.";
        }

        // Email
        if (formData.email.trim() === "") {
            newErrors.email = "Please enter your email.";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        // In Game Name
        if (formData.inGameName.trim() === "") {
            newErrors.inGameName = "Please enter your in-game name.";
        }

        // UID
        if (formData.uid.trim() === "") {
            newErrors.uid = "Please enter your Free Fire UID.";
        } else if (!/^\d+$/.test(formData.uid)) {
            newErrors.uid = "UID should contain only numbers.";
        }

        // Level
        if (formData.level === "") {
            newErrors.level = "Please enter your player level.";
        } else if (Number(formData.level) < 50) {
            newErrors.level = "Player level must be 50 or above.";
        }

        // Phone
        if (formData.phone.trim() === "") {
            newErrors.phone = "Please enter your phone number.";
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone number must be 10 digits.";
        }

        // OTP
        if (formData.otp.trim() === "") {
            newErrors.otp = "Please enter OTP.";
        }

        // Rules Checkbox
        if (!formData.acceptedRules) {
            newErrors.acceptedRules =
                "You must accept the Tournament Rules.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(e) {

        e.preventDefault();

        if (validateForm()) {

            console.log(formData);

            alert("Registration Successful!");

        }

    }
    return (

        <section className="register">

            {/* Background Overlay */}

            <div className="overlay"></div>

            {/* Fire Particles */}

            <div className="particles"></div>

            <div className="container">

                {/* ================= TOP ================= */}
                <div className="top-area">

                    <Link to="/" className="back-btn">

                        <FaArrowLeft />

                        <span>Back To Home</span>

                    </Link>

                </div>
                {/* ================= HERO ================= */}

                <div className="hero-title">

                    <h1>

                        PRE REGISTER

                        <span> NOW</span>

                    </h1>

                    <div className="hero-line"></div>

                    <p>

                        Complete the registration form to reserve
                        your tournament slot and become a part of
                        India's biggest Free Fire Championship.

                    </p>

                </div>

                {/* ================= MAIN ================= */}

                <div className="register-grid">

                    {/* ================= LEFT ================= */}

                    <div className="left-card">

                        <h2>

                            REGISTRATION FORM

                        </h2>

                        <div className="title-divider"></div>

                         {/* //Full Name section */}
                        <div className="input-box">

                            <FaUser className="icon" />

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        fullName: e.target.value,
                                    })
                                }
                            />

                            {errors.fullName && (
                                <p className="error-text">
                                    {errors.fullName}
                                </p>
                            )}

                        </div>
                        {/* // Date of Birth section */}
                        <div className="input-box">

                            <FaCalendarAlt className="icon" />

                            <input
                                type="date"
                                value={formData.dob}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        dob: e.target.value,
                                    })
                                }
                            />

                            {errors.dob && (
                                <p className="error-text">
                                    {errors.dob}
                                </p>
                            )}

                        </div>
                         {/* // Email section */}
                        <div className="input-box">

                            <FaEnvelope className="icon" />

                            <input
                                type="email"
                                placeholder="Gmail Address"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value,
                                    })
                                }
                            />

                            {errors.email && (
                                <p className="error-text">
                                    {errors.email}
                                </p>
                            )}

                        </div>
                        {/* // In Game Name section */}
                        <div className="input-box">

                            <FaGamepad className="icon" />

                            <input
                                type="text"
                                placeholder="In Game Name"
                                value={formData.inGameName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        inGameName: e.target.value,
                                    })
                                }
                            />

                            {errors.inGameName && (
                                <p className="error-text">
                                    {errors.inGameName}
                                </p>
                            )}

                        </div>
                      {/* // Free Fire UID section */}
                        <div className="input-box">

                            <FaGamepad className="icon" />

                            <input
                                type="text"
                                placeholder="Free Fire UID"
                                value={formData.uid}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        uid: e.target.value,
                                    })
                                }
                            />

                            {errors.uid && (
                                <p className="error-text">
                                    {errors.uid}
                                </p>
                            )}

                        </div>
                      {/* // Player Level section */}
                        <div className="input-box">

                            <FaStar className="icon" />

                            <input
                                type="number"
                                placeholder="Player Level (50+)"
                                value={formData.level}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        level: e.target.value,
                                    })
                                }
                            />

                            {errors.level && (
                                <p className="error-text">
                                    {errors.level}
                                </p>
                            )}

                        </div>
                        {/* // Phone Number section */}
                        <div className="input-box">

                            <FaPhoneAlt className="icon" />

                            <input
                                type="tel"
                                placeholder="Working Phone Number"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        phone: e.target.value,
                                    })
                                }
                            />

                            {errors.phone && (
                                <p className="error-text">
                                    {errors.phone}
                                </p>
                            )}

                        </div>
                        {/* // OTP section */}
                        <div className="otp-row">

                            <input
                                type="text"
                                placeholder="Enter OTP"
                                value={formData.otp}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        otp: e.target.value,
                                    })
                                }
                            />

                            <button>
                                Send OTP
                            </button>

                        </div>

                        {errors.otp && (
                            <p className="error-text">
                                {errors.otp}
                            </p>
                        )}

                        <div className="checkbox">

                            <input
                                type="checkbox"
                                id="rules"
                                checked={formData.acceptedRules}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        acceptedRules: e.target.checked
                                    })
                                }
                            />

                            <label htmlFor="rules">

                                I agree to the Tournament Rules &
                                Privacy Policy

                            </label>

                        </div>

                        {errors.acceptedRules && (

                            <p className="error-text">

                                {errors.acceptedRules}

                            </p>

                        )}

                        <button
                            className="main-btn"
                            onClick={handleSubmit}
                        >
                            PRE REGISTER
                        </button>
                    </div>
                    {/* ================= RIGHT ================= */}

                    <div className="right-card">

                        <div className="info-card">

                            <FaTrophy className="card-icon" />

                            <h2>TOURNAMENT DETAILS</h2>

                            <div className="info-row">
                                <span>Prize Pool</span>
                                <strong>₹50,000</strong>
                            </div>

                            <div className="info-row">
                                <span>Entry Fee</span>
                                <strong>FREE</strong>
                            </div>

                            <div className="info-row">
                                <span>Mode</span>
                                <strong>Squad</strong>
                            </div>

                            <div className="info-row">
                                <span>Region</span>
                                <strong>India</strong>
                            </div>

                            <div className="info-row">
                                <span>Slots</span>
                                <strong>100 Teams</strong>
                            </div>

                            <div className="info-row">
                                <span>Registration</span>
                                <strong>Open</strong>
                            </div>

                        </div>

                        <div className="rules-card">

                            <FaShieldAlt className="card-icon" />

                            <h2>IMPORTANT RULES</h2>

                            <ul>

                                <li>Player level must be above 50.</li>

                                <li>Valid Free Fire UID is required.</li>

                                <li>Phone verification through OTP.</li>

                                <li>Only one registration per player.</li>

                                <li>Hacking or cheating will lead to permanent disqualification.</li>

                                <li>Room ID & Password will be shared before the match.</li>

                            </ul>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Register;