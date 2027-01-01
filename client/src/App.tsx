import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import Layout from "./components/layout/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { PageLoader } from "./components/ui/PageLoader";
import { ThemeProvider } from "./components/ui/ThemeProvider";
import ProtectedRoute from "./features/admin/ProtectedRoute";

const Home = React.lazy(() => import("./features/home/Home"));
const AboutPage = React.lazy(() => import("./features/about/About"));
const SkillsPage = React.lazy(() => import("./features/skills/Skills"));
const ProjectsPage = React.lazy(() => import("./features/projects/Projects"));
const ProjectDetail = React.lazy(() => import("./features/projects/ProjectDetail"));
const CertificatesPage = React.lazy(() => import("./features/certificates/Certificates"));
const ContactPage = React.lazy(() => import("./features/contact/Contact"));

const AdminLayout = React.lazy(() => import("./features/admin/AdminLayout"));
const AdminLogin = React.lazy(() => import("./features/admin/AdminLogin"));
const AdminDashboard = React.lazy(() => import("./features/admin/AdminDashboard"));
const AdminProjects = React.lazy(() => import("./features/admin/AdminProjects"));
const AdminSkills = React.lazy(() => import("./features/admin/AdminSkills"));
const AdminCertificates = React.lazy(() => import("./features/admin/AdminCertificates"));
const AdminMessages = React.lazy(() => import("./features/admin/AdminMessages"));
const NotFound = React.lazy(() => import("./features/admin/NotFound"));

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="shah-jan-theme">
      <HelmetProvider>
        <MotionConfig reducedMotion="user">
          <Router>
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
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
                    <Route index element={<AdminDashboard />} />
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
        </MotionConfig>
      </HelmetProvider>
    </ThemeProvider>
  );
};

export default App;