import {
    FaUtensils,
    FaPhone,
    FaHome,
    FaClipboardList,
    FaInfoCircle,
    FaBars,
    FaTimes
} from "react-icons/fa";
import { useState } from "react";
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="navbar">
      <h2 className="logo" href="/"><FaUtensils/> Golden Taste</h2>
        <div className="menu-icon" onClick={()=>setIsOpen(!isOpen)}>
              {isOpen?<FaTimes/> : <FaBars/>}
        </div>
      <ul className={isOpen ? "nav-links active" : "nav-links"}>
        <li onClick={() => setIsOpen(false)}>
          <a href="#home">
            <FaHome />
            Home
            </a>
        </li>

        <li onClick={() => setIsOpen(false)}>
          <a href="#menu">
            <FaClipboardList />
            Menu
            </a>
        </li>

        <li onClick={() => setIsOpen(false)}>
          <a href="#about">
            <FaInfoCircle />
            About
            </a>
        </li>

        <li onClick={() => setIsOpen(false)}>
          <a href="#contact">
            <FaPhone />
            Contact
            </a>
        </li>
</ul>
    </nav>
  );
}

