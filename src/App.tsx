import Photography from './pages/photography';
import { useEffect } from 'react';
import {
  HashRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router';

import MobileNav from './components/MobileNav';
import logo from './assets/my-logo.svg';
import './App.css';

import Home from './pages/home';
import Projects from './pages/projects';
import About from './pages/about';
import Skills from './pages/skills';
import Contact from './pages/contact';
import Project1 from './pages/project1';
import AestheticShot from './pages/aesthetic-shot';
import PassionShot from './pages/passion-shot';
import Headshot from './pages/headshot';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Header() {
  return (
    <header className="header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink
          to="/"
          className="logo-container"
          aria-label="Lena Semmler — Home"
        >
          <img src={logo} alt="" className="logo" />
        </NavLink>

        <MobileNav>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/experience">Experience</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </MobileNav>
      </nav>
    </header>
  );
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/photography" element={<Photography />} />
          <Route path="/projects/project-1" element={<Project1 />} />
          <Route path="/projects/aesthetic-shot" element={<AestheticShot />} />
          <Route path="/projects/passion-shot" element={<PassionShot />} />
          <Route path="/projects/headshot" element={<Headshot />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Skills />} />
          <Route path="/skills" element={<Navigate to="/experience" replace />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} Lena Semmler. All rights reserved.
        </p>
      </footer>
    </HashRouter>
  );
}

export default App;