import "./Navigation.css";
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="nav-bar">
      <Link to="/">About</Link>
      <Link to="/skills">Skills</Link>
      <p>projects</p>
      <p>contact</p>
    </nav>
  );
}

export default Navigation;
