import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About/About.tsx";
import Skills from "./pages/Skills/Skills.tsx";
import Navigation from "./components/Navigation/Navigation.tsx";
import Projects from "./pages/Projects/Projects.tsx";
import Contact from "./pages/Contact/Contact.tsx";

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
