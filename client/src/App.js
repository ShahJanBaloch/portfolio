import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
const ProjectDetail = React.lazy(() => import("./features/projects/ProjectDetail"));
const CertificatesPage = React.lazy(() => import("./features/certificates/Certificates"));
const ContactPage = React.lazy(() => import("./features/contact/Contact"));
// Lazy-loaded admin components
const AdminLayout = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminLayout,
})));
const AdminLogin = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminLogin,
})));
const AdminProjects = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminProjects,
})));
const AdminSkills = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminSkills,
})));
const AdminCertificates = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminCertificates,
})));
const AdminMessages = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.AdminMessages,
})));
const NotFound = React.lazy(() => import("./features/admin/placeholders").then((module) => ({
    default: module.NotFound,
})));
const App = () => {
    return (_jsxs(ThemeProvider, { defaultTheme: "dark", storageKey: "vite-ui-theme", children: [_jsx(MetaTag, { title: "Shah Jan's Portfolio", description: "Welcome to my personal portfolio.", keywords: "portfolio, react, typescript, nodejs" }), _jsx(Router, { children: _jsx(Suspense, { fallback: _jsx("div", { children: "Loading..." }), children: _jsxs(Routes, { children: [_jsxs(Route, { path: "/", element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(Home, {}) }), _jsx(Route, { path: "about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "skills", element: _jsx(SkillsPage, {}) }), _jsx(Route, { path: "projects", element: _jsx(ProjectsPage, {}) }), _jsx(Route, { path: "projects/:slug", element: _jsx(ProjectDetail, {}) }), _jsx(Route, { path: "certificates", element: _jsx(CertificatesPage, {}) }), _jsx(Route, { path: "contact", element: _jsx(ContactPage, {}) })] }), _jsx(Route, { path: "/admin", element: _jsx(ProtectedRoute, {}), children: _jsxs(Route, { element: _jsx(AdminLayout, {}), children: [_jsx(Route, { path: "projects", element: _jsx(AdminProjects, {}) }), _jsx(Route, { path: "skills", element: _jsx(AdminSkills, {}) }), _jsx(Route, { path: "certificates", element: _jsx(AdminCertificates, {}) }), _jsx(Route, { path: "messages", element: _jsx(AdminMessages, {}) })] }) }), _jsx(Route, { path: "/admin/login", element: _jsx(AdminLogin, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFound, {}) })] }) }) })] }));
};
export default App;
