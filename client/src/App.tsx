import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Placeholder components for each section
import Hero from './features/hero/Hero';

const Home = () => <Hero />;
import About from './features/about/About';

const AboutPage = () => <About />;
import Skills from './features/skills/Skills';

const SkillsPage = () => <Skills />;
import Projects from './features/projects/Projects';

const ProjectsPage = () => <Projects />;
import Certificates from './features/certificates/Certificates';

const CertificatesPage = () => <Certificates />;
import Contact from './features/contact/Contact';

const ContactPage = () => <Contact />;

import { ThemeProvider } from './components/ui/ThemeProvider';

import ProjectDetail from './features/projects/ProjectDetail';

// ... (other imports)

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;