import "./Navigation.css";
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="nav-bar">
      <Link to="/">about</Link>
      <Link to="/skills">skils</Link>
      <Link to="/projects">projects</Link>
      <Link to="/contact">contact</Link>
    </nav>
  );
}

export default Navigation;
