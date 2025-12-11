/* eslint-disable react-hooks/exhaustive-deps */
import Footer from "./Footer";
import Header from "./Header";
import { useRouter } from "next/router";

import { useEffect, useState, useContext } from "react";
import { userContext } from "../pages/_app";
import Service from "@/components/Service";
import Works from "@/components/Works";
import Cleaning from "@/components/Cleaning";
import Navbar from "./navbar";
import { ToastContainer } from "react-toastify";

// import constant from "./constant";

const Layout = ({ children, loader, toaster, constant }) => {
  const [user, setUser] = useContext(userContext);
  const router = useRouter();

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="bg-black">
        <ToastContainer className={"z-50"} />
        <div className="  flex-col bg-black relative">
          {/* md:pt-28 pt-20 */}
          {/* mt-28 " style={{
          height: 'calc(99vh-112px)'
        }} */}
          {(router.route !== "/login" && router.route !== '/forgot-password') && (
            <div className="!z-50 fixed w-full top-0">
              <Navbar
                user={user}
                setUser={setUser}
                loader={loader}
                toaster={toaster}
              />
            </div>
          )}
          <div
            className={`z-0 ${(router.route !== "/login" && router.route !== '/forgot-password') && "fixed"
              } md:top-28 top-20 bottom-0 overflow-auto right-0 left-0  flex-1 no-scrollbar`}
          >
            <main className={"flex-1"}>{children}</main>
            {(router.route !== "/login" && router.route !== '/forgot-password') && (
              <Footer loader={loader} toaster={toaster} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
