import { useState } from "react";
import logo from "../assets/logo.svg";
import "../styles/header.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <main className="header_component">
        <div className="header_logo">
          <img src={logo} alt="logo" />
        </div>

        <div className="header_links">
          <a href="#features">Features</a>
          <a href="#analytics">Analytics</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonial">Testimonial</a>
        </div>

        <div className="header_auth">
          <a href="">Sign In</a>
          <button className="button_primary">Start free trial</button>

          {/* Hamburger */}
          <div className="hamburger" onClick={() => setOpen(!open)}>
            <GiHamburgerMenu />
          </div>
        </div>
      </main>

      {/* Sidebar */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="close_sidebar" onClick={() => setOpen(false)}>
          <AiOutlineClose />
        </div>

        <a href="#features" onClick={() => setOpen(false)}>
          Features
        </a>
        <a href="#analytics" onClick={() => setOpen(false)}>
          Analytics
        </a>
        <a href="#pricing" onClick={() => setOpen(false)}>
          Pricing
        </a>
        <a href="#testimonial" onClick={() => setOpen(false)}>
          Testimonial
        </a>

        <hr />

        <a href="">Sign In</a>
        <button className="button_primary">Start free trial</button>
      </aside>
    </>
  );
};

export default Header;
