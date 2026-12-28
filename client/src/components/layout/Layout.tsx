import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main
        className={
          isHome
            ? "w-full flex-grow bg-white px-4 text-slate-950"
            : "container mx-auto flex-grow px-4 py-8 sm:px-6 lg:px-8"
        }
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
