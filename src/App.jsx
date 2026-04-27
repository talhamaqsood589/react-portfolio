import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./App.css";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Page = ({ title, children }) => (
  <motion.div
    className="page"
    variants={fadeIn}
    initial="hidden"
    animate="visible"
  >
    <h2>{title}</h2>
    {children}
  </motion.div>
);

const Navbar = () => (
  <nav>
    <h1>MyPortfolio</h1>
    <div>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/contact">Contact</Link>
    </div>
  </nav>
);

const Home = () => (
  <Page title="Home">
    <div className="card">
      <h3>Hi, I'm a Web Developer 🚀</h3>
      <p>I create modern, responsive and attractive websites.</p>
    </div>
  </Page>
);

const About = () => (
  <Page title="About Me">
    <div className="card">
      <p>Frontend Developer with a strong passion for creating responsive, user-friendly web interfaces using modern technologies like HTML, CSS, JavaScript, and React.</p>
    </div>
  </Page>
);

const Skills = () => (
  <Page title="Skills">
    <div className="grid">
      {["HTML", "CSS", "JavaScript", "React"].map((skill, i) => (
        <div key={i} className="card skill">
          {skill}
        </div>
      ))}
    </div>
  </Page>
);

const Projects = () => (
  <Page title="Projects">
    <div className="grid">
      {["Project 1"].map((proj, i) => (
        <div key={i} className="card">
          <h4>{proj}</h4>
          <p>Make a responsive Resume.</p>
        </div>
      ))}
      {["Project 2"].map((proj, i) => (
        <div key={i} className="card">
          <h4>{proj}</h4>
          <p>Make a responsive Portfolio.</p>
        </div>
      ))}
    </div>
  </Page>
);

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <Page title="Contact">
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required />
        <button>Send</button>
      </form>
    </Page>
  );
};

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

