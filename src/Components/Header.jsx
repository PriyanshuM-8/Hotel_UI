import React, { useEffect, useState } from 'react'
import './CSS/Header.css'

// import Logo_back from '/public/Images/logo_black.png'
const Header = () => {
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState("");


    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        }
        window.addEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            const about = document.getElementById("about");
            const rooms = document.getElementById("rooms");
            const home = document.getElementById("home");
            const gallery = document.getElementById("gallery")
            const activity = document.getElementById("activity")

            const scrollPosition = window.scrollY + 100;

            if (
                about.offsetTop <= scrollPosition &&
                about.offsetTop + about.offsetHeight > scrollPosition
            ) {
                setActiveSection("about");
            }
            else if (
                rooms.offsetTop <= scrollPosition &&
                rooms.offsetTop + rooms.offsetHeight > scrollPosition
            ) {
                setActiveSection("rooms");
            }
            else if(
                home.offsetTop <= scrollPosition && 
                home.offsetTop + home.offsetHeight > scrollPosition
            ) {
                setActiveSection("home")
            }
            else if(
                gallery.offsetTop <= scrollPosition &&
                gallery.offsetTop + gallery.offsetHeight > scrollPosition
            )
            {
                setActiveSection("gallery")
            }
            else if(
                activity.offsetTop <= scrollPosition &&
                activity.offsetTop + activity.offsetHeight > scrollPosition

            )
            {
                setActiveSection("activity")
            }

        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    return (
        <>
            <div className={`header ${scrolled ? "scrolled" : ""}`}>
                <div className="logo">
                    <img
                        src={scrolled ? "/Images/logo_black.png" : "/Images/logo_white.png"}
                        alt="logo"
                        className='black_logo' />
                </div>

              


                {/* laptop menu */}
                <div className="menu">
                    <ul className={scrolled ? "menu-black" : "menu-white"}>
                        <li className={activeSection === "about" ? "active" : ""}>
                            About
                        </li>
                        <li className={activeSection === "rooms" ? "active" : ""}>
                            Rooms
                        </li>
                        <li className={activeSection==="gallery"?"active":""}>Gallery</li>
                        <li className={activeSection==="activity"?"active":""}>Activities</li>
                    </ul>
                    <button>Contact Us</button>
                </div>


                {/* menu icon */}

                <div onClick={() => setMenuOpen(!menuOpen)} className={`humburger ${scrolled ? "black" : "white"}`}>
                    <i class="bi bi-list"></i>
                </div>
                {menuOpen && (

                    <div className="mobile-menu">
                        <div onClick={() => setMenuOpen(!menuOpen)}>
                            <i class="bi bi-list"></i>
                        </div>
                        <ul>
                            <li onClick={() => setMenuOpen(false)}>About</li>
                            <li onClick={() => setMenuOpen(false)}>Rooms</li>
                            <li onClick={() => setMenuOpen(false)}>Gallery</li>
                            <li onClick={() => setMenuOpen(false)}>Activities</li>
                        </ul>
                    </div>


                )}
            </div>

        </>
    )
}

export default Header