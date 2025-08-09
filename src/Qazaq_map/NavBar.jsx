import { Link, useLocation } from "react-router-dom";
import "./index.css";

function NavBar() {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      <Link to="/" className={pathname === "/" ? "active" : ""}>🌊 Көлдер мен өзендер</Link>
      <Link to="/auyldar" className={pathname === "/auyldar" ? "active" : ""}>🌲 Ауылдар</Link>
      <Link to="/tauar" className={pathname === "/tauar" ? "active" : ""}>🌄 Таулар</Link>
      <Link to="/orman" className={pathname === "/orman" ? "active" : ""}>🌳 Ормандар</Link>
      <Link to="/colder" className={pathname === "/" ? "active" : ""}>🏠 Home</Link>
      
    </nav>
  );
}

export default NavBar;
