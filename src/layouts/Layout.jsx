import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { Suspense } from "react";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";


function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <ScrollToTop />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-[70vh]">
              <Loader />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default Layout;