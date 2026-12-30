import { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";
import Arrow from "./Arrow";
import "../Css/Navbar.css";

const links = { hero: "Home", about: "About", memberships: "Memberships", facilities: "Facilities", contact: "Contact" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const toggle = useRef(null);

  useEffect(() => {
    const sections = Object.keys(links).map(id => document.getElementById(id));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= Math.max(90, window.innerHeight / 4));
      setActive(bottom ? "contact" : current?.id ?? "hero");
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a href="#hero" onClick={() => setOpen(false)}><img src={logo} alt="ForgeFit home" /></a>
      <button ref={toggle} className="hamburger" aria-label="Toggle menu" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      {open && <div className="menu-dismiss" onClick={() => setOpen(false)} />}
      <div id="navigation" className={open ? "open" : ""}>
        {Object.entries(links).map(([id, label]) =>
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
        )}
      </div>
      <a className="btn" href="#memberships" onClick={() => setOpen(false)}>Join now <Arrow /></a>
    </nav>
  );
}
