import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
// import { useState } from "react";
import { useRouter } from "next/router";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
// import { Api } from "@/services/service";
// import { userContext } from "@/pages/_app";

const Navbar = (props) => {
  const router = useRouter();
  const [navbar, setNavbar] = useState(false);
  const [showSub, setShowSub] = useState("");

  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("HOME");
  const [logInButoon, setLogInButton] = useState("");
  const [href, setHref] = useState("");
  // const [user, setUser] = useContext(userContext);
  // console.log(user);

  // useEffect(() => {
  //   if (user?.token) {
  //     setLogInButton("LOG OUT");
  //   } else {
  //     setLogInButton("LOG IN");
  //   }
  // }, [user]);

  // const loginHandler = () => {
  //   setNavbar(!navbar);
  //   if (user?.token) {
  //     localStorage.removeItem("user");
  //     localStorage.removeItem("token");
  //     setUser({});
  //     props.toaster({ type: "success", message: "Logout Successful" });
  //     console.log('out')
  //     router.replace("/");
  //   } else {
  //     router.replace("/auth/login");
  //   }
  // };

  // const getServices = () => {
  //   props.loader(true);
  //   Api("get", `service/allservices`, "", router).then(
  //     (res) => {
  //       // console.log("res================>", res);
  //       props.loader(false);

  //       if (res?.status) {
  //         const service = [];
  //         res?.data?.services.forEach((element) => {
  //           service.push({
  //             href: `/services/${element.value}?label=${element?.label}&value=${element?.value} `,
  //             title: element.label,
  //           });
  //         });
  //         setServices(service);
  //         // console.log(service);
  //       } else {
  //         console.log(res?.data?.message);
  //         props.toaster({ type: "error", message: res?.data?.message });
  //       }
  //     },
  //     (err) => {
  //       props.loader(false);
  //       console.log(err);
  //       props.toaster({ type: "error", message: err?.data?.message });
  //       props.toaster({ type: "error", message: err?.message });
  //     }
  //   );
  // };

  const handleButtonClick = () => {
    router.push("/");
    setTimeout(() => {
      var element = document.querySelector("#hero");
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 1000);
  };

  const menuItems = [
    {
      href: "#hero",
      title: "Home",
      sub: false,
    },
    {
      href: "#products",
      title: "Our Products",
      sub: false,
    },

    {
      href: "#services",
      title: "Our Repair services",
      sub: false,
    },
    // {
    //   href: "#ourProduct",
    //   title: "Categories",
    //   sub: false,
    // },
    // {
    //   href: "#repairing",
    //   title: "Repairing",
    //   sub: false,
    // },
    // {
    //   href: "#accessorie",
    //   title: "Accessories",
    //   sub: false,
    // },
    {
      href: "#aboutUs",
      title: "About us",
      sub: false,
    },
    {
      href: "#contact",
      title: "Contact us",
      sub: false,
    },
  ];
  console.log(router);
  return (
    <nav
      className={`flex justify-center  md:h-28 min-h-max ${navbar ? "h-auto" : "h-20"
        }  bg-white w-full z-50 md:p-0 p-3 `}
    >
      <div className="flex w-full justify-between items-center  md:px-[100px]">
        {/* //fixed */}
        <div className="flex items-center  justify-between w-full  ">
          <div className="flex justify-left items-center col-span-2">
            <div className={`flex justify-left items-center md:pl-0 pl-2`}>
              <img
                className=" md:h-14 w-[80%] object-contain cursor-pointer"
                src="/mainLogo-3.png"
                onClick={handleButtonClick}
              />
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                localStorage.clear();
                router.replace("/login");
              }}
              className="block md:text-[22px] Poppins font-medium text-sm py-1  justify-self  pl-0  text-white   md:text-center cursor-pointer bg-black h-10 w-24 rounded-xl	"
            >
              Logout
            </button>
          </div>

          {/*<div className="md:hidden flex md:order-2 col-span-5 justify-end">
            <button
              onClick={() => setNavbar(!navbar)}
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex self-end items-center p-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 "
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="black"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div> */}

          {/* <div className="justify-end items-end  w-full  md:col-span-5 col-span-7 flex">
            <div
              className={`flex-1   md:block pb-0 md:mt-0 ${
                navbar ? "block" : "hidden"
              }`}
            >
              <ul className="flex justify-end md:items-center flex-col p-2 mt-1 md:h-20 rounded-lg bg-custom-theme  md:flex-row md:space-x-12 md:mt-0 md:text-sm md:font-medium md:border-0  md:pl-0 pl-3">
                {menuItems.map((menu, i) => (
                  <li key={i}>
                    <div className="flex">
                      <div className="group ">
                        <div className="md:h-16 h-10 flex items-center">
                          <div
                            onClick={() => {
                              if (router.route === "/") {
                                var element = document.querySelector(menu.href);
                                element.scrollIntoView({
                                  behavior: "smooth",
                                  block: "start",
                                });
                              } else {
                                if (
                                  menu.href === "#products" ||
                                  menu.href === "#services"
                                ) {
                                  var element = document.querySelector(
                                    menu.href
                                  );
                                  element.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start",
                                  });
                                } else {
                                  router.push("/");
                                  setTimeout(() => {
                                    var element = document.querySelector(
                                      menu.href
                                    );
                                    element.scrollIntoView({
                                      behavior: "smooth",
                                      block: "start",
                                    });
                                  }, 1000);
                                }
                              }

                              setNavbar(!navbar);
                              setTitle(menu.title);
                            }}
                            className="block md:text-[22px] Poppins font-medium text-sm py-1  justify-self  pl-0  text-custom-darkBlack   md:text-center cursor-pointer"
                            aria-current="page"
                          >
                            {menu.title}
                          </div>
                        </div>
                       
                      </div>
                    </div>
                  </li>
                ))}
                
              </ul>
            </div>
        
          </div> */}

          {/* <div className="justify-between w-full md:max-w-max col-span-1 md:flex hidden">
            <a href="tel:+44(0)203 105 1636" className="text-white md:text-sm font-nunito font-bold hover:font-bold text-sm py-1  justify-self  pl-0  md:text-center ">Tel : +44 7737 518194</a>
          </div> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
