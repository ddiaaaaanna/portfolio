import "./About.css";
import { FaGithub } from "react-icons/fa";

function About() {
  return (
    <div className="about-container">
      <h1>Hello, I'm Diana</h1>
      <p>Junior front end developer</p>
      <a href="https://github.com/ddiaaaaanna" target="blank_">
        <FaGithub />
      </a>
    </div>
  );
}

export default About;
