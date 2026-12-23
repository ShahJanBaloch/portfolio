import MetaTag from "./components/MetaTag";
import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { ThemeProvider } from "./components/ui/ThemeProvider";
import ProtectedRoute from "./features/admin/ProtectedRoute";

// Lazy-loaded page components
const Home = React.lazy(() => import("./features/hero/Hero"));
const AboutPage = React.lazy(() => import("./features/about/About"));
const SkillsPage = React.lazy(() => import("./features/skills/Skills"));
const ProjectsPage = React.lazy(() => import("./features/projects/Projects"));
const ProjectDetail = React.lazy(
  () => import("./features/projects/ProjectDetail"),
);
const CertificatesPage = React.lazy(
  () => import("./features/certificates/Certificates"),
);
const ContactPage = React.lazy(() => import("./features/contact/Contact"));

// Lazy-loaded admin components
const AdminLayout = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminLayout,
  })),
);
const AdminLogin = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminLogin,
  })),
);
const AdminProjects = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminProjects,
  })),
);
const AdminSkills = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminSkills,
  })),
);
const AdminCertificates = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminCertificates,
  })),
);
const AdminMessages = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.AdminMessages,
  })),
);
const NotFound = React.lazy(() =>
  import("./features/admin/placeholders").then((module) => ({
    default: module.NotFound,
  })),
);

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <MetaTag
        title="Shah Jan's Portfolio"
        description="Welcome to my personal portfolio."
        keywords="portfolio, react, typescript, nodejs"
      />
      <Router>
        <Suspense fallback={<div>Loading...</div>}>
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
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="projects" element={<AdminProjects />} />
                <Route path="skills" element={<AdminSkills />} />
                <Route path="certificates" element={<AdminCertificates />} />
                <Route path="messages" element={<AdminMessages />} />
              </Route>
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
};

export default App;
