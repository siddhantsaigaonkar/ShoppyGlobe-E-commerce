import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { Suspense } from "react";
import Loader from "../components/Loader";




function Layout() {
  return (
    <>
      <Header />

      <main>
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-[80vh]">
              <h1 className="text-2xl font-semibold"><Loader/></h1>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}

export default Layout;
