import { useState } from "react";
import { useEffect } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
function Navbarr() {
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth > 576);
  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 576);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
  }, []);
  return (
    <div
      className={isSmallScreen ? "cintainer-Navbar togale" : "cintainer-Navbar"}
    >
     <NavLink className="nav-link" to="/"><button>list</button></NavLink>
     <NavLink className="nav-link" to="/EntryForm" ><button>form</button></NavLink>
    </div>
  );
}
export default Navbarr;
