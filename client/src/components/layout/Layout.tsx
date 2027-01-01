import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { SkipLink } from "../ui/SkipLink";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;