import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close menu when user clicks a link
  const handleLinkClick = () => setOpen(false);

  // Close menu if screen is resized to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={handleLinkClick}>
          BJK Academy
        </a>

        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#about" onClick={handleLinkClick}>About</a>
          <a href="#services" onClick={handleLinkClick}>Services</a>
          <a href="#courses" onClick={handleLinkClick}>Security Courses</a>
          <a href="#contact" onClick={handleLinkClick}>Contact</a>
        </div>
      </div>
    </nav>
  );
}
