import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { SkipLink } from "../ui/SkipLink";
export function Layout() {
    return (_jsxs("div", { className: "flex min-h-screen flex-col bg-background", children: [_jsx(SkipLink, {}), _jsx(Header, {}), _jsx("main", { id: "main-content", tabIndex: -1, className: "flex-1 outline-none pt-16", children: _jsx(Outlet, {}) }), _jsx(Footer, {})] }));
}
export default Layout;
