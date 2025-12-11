import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import FooterLogo from "../public/footer-logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { BsInstagram } from 'react-icons/bs'

function Footer(props) {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [email, setEmail] = useState("");

  // useEffect(() => {
  //   getServices();
  // }, []);

  // const getServices = () => {
  //   props.loader(true);
  //   Api("get", `service/allservices`, "", router).then(
  //     (res) => {
  //       console.log("res================>", res);
  //       props.loader(false);

  //       if (res?.status) {
  //         setServices(res?.data?.services);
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
  const [footer, setfooter] = useState(false);
  const [title, setTitle] = useState("HOME");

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

  const subscribe = () => {
    if (!email) {
      return;
    }
    if (!checkEmail(email)) {
      props.toaster({ type: "error", message: "Email is invalid" });
      return;
    }
    props.loader(true);
    Api("post", `add-subscriber`, { email }, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setEmail("");
          props.toaster({
            type: "success",
            message: "succesfully subscribed",
          });
          // Your email is saved successfully
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };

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

  return (
    <div>
      <div className="bg-custom-lightGrayA">
        <div className=" h-full md:px-[100px]">
          <div className="grid  md:grid-cols-2 grid-cols-1  md:py-16 py-5 md:px-0 px-5">
            <div className="md:pb-0 pb-5 order-1">
              {/* md:col-span-2 col-span-2 */}
              {/* <Image
                src={FooterLogo}
                alt=""
                width={400}
                onClick={handleButtonClick}
              /> */}
              <img
                className=" w-[350px] object-contain cursor-pointer"
                src="/mainLogo-3.png"
                onClick={handleButtonClick}
              />

              {/* <p className="text-custom-gray text-xl font-normal Roboto py-5 w-[300px] md:text-start text-center">
                Lorem ipsum dolor sit amet consectetur.
              </p> */}
              <div className="md:flex hidden mt-5">
                <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center">
                  <FaFacebookF className="text-white h-8 w-8 " />
                </div>
                <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center mx-2">
                  <BsInstagram className="text-white h-8 w-8 " />
                </div>
                <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center">
                  <FaTwitter className="text-white h-8 w-8 " />
                </div>
                <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center mx-2">
                  <FaLinkedinIn className="text-white h-8 w-8 " />
                </div>
                {/* <img src="/facebook.png" />
                <img className="px-2" src="/instagram.png" />
                <img src="/twitter.png" />
                <img className="px-2" src="/linkedin.png" /> */}
              </div>
            </div>

            {/* <div className="order-2">
              <div>
                <ul className="">
                  <li className="text-black text-xl font-normal Roboto mb-5 text-start ">
                    Menu
                  </li>
                  {menuItems.map((menu, i) => (
                    <li key={i}>
                      <div className="group">
                        <div className="md:h-10 h-10 flex items-center">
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
                            }}
                            className="block  md:text-xl text-base font-normal Roboto
                            pl-0 text-black cursor-pointer"
                            aria-current="page"
                          >
                            {menu.title}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div> */}

            {/* <div>
              <p className="text-custom-lightGray text-xl font-normal Roboto mb-5 md:text-start text-center">
               Menu
              </p>
              <p className="text-custom-gray text-xl font-normal Roboto mb-5 md:text-start text-center">
                Home
              </p>
              <p className="text-custom-gray text-xl font-normal Roboto mb-5 md:text-start text-center">
                Our Products
              </p>
              <p className="text-custom-gray text-xl font-normal Roboto mb-5 md:text-start text-center">
                Our Repair services
              </p>
              <p className="text-custom-gray text-xl font-normal Roboto mb-5 md:text-start text-center">
                About us
              </p>
              <p className="text-custom-gray text-xl font-normal Roboto mb-5 md:text-start text-center">
                Contact us
              </p>
            </div> */}
            <div className="md:order-2 order-2 w-full md:mb-0  mb-5">
              {/* col-span-2 */}
              <p className="text-black text-xl	font-bold Roboto mb-5 md:text-center text-left">
                Contact
              </p>
              <p className="text-black md:text-xl text-base font-normal Roboto mb-2 md:text-center text-left">
                Address: 16A Salmons Way , RM13 9UL
              </p>
              <p className="text-black md:text-xl text-base font-normal Roboto mb-2 md:text-center text-left">
                Business Tel:
                <a href="tel:+44 7460 669688">+44 7460 669688</a>
              </p>

              <p className="text-black md:text-xl text-base font-normal Roboto mb-2 md:text-center text-left">
                Email:
                <a href="mailto:info@pinpointchase.co.88">
                  info@pinpointchase.co.uk
                </a>
              </p>

              {/* <div className="md:flex hidden flex-col  md:mt-0 mt-5  ">
                <p className="text-[#EAEAEA] text-xl font-normal Roboto mb-5 text-left">
                  Legal
                </p>
                <p className="text-custom-gray md:text-xl text-base font-normal Roboto mb-5">
                  Terms & conditions
                </p>
                <p className="text-custom-gray md:text-xl text-base font-normal Roboto mb-5">
                  Privacy Policy
                </p>
              </div> */}
            </div>
            {/* <div className=" flex flex-col md:pl-5 md:my-0 my-10  md:order-4 order-2 ">
              <p className="text-black text-xl font-normal Roboto mb-5 text-left">
                Legal
              </p>
              <p className="text-black md:text-xl text-base font-normal Roboto mb-2">
                Terms & conditions
              </p>
              <p className="text-black md:text-xl text-base font-normal Roboto mb-2">
                Privacy Policy
              </p>
            </div> */}
            <div className="flex md:hidden justify-center order-5">
              {/* col-span-2 */}
              {/* <div className="bg-black h-20 w-20 rounded-full"></div> */}
              <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center">
                <FaFacebookF className="text-white h-8 w-8 " />
              </div>
              <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center mx-2">
                <BsInstagram className="text-white h-8 w-8 " />
              </div>
              <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center">
                <FaTwitter className="text-white h-8 w-8 " />
              </div>
              <div className="bg-black h-14 w-14 rounded-2xl flex justify-center items-center mx-2">
                <FaLinkedinIn className="text-white h-8 w-8 " />
              </div>
              {/* <img src="/facebook.png" />
              <img className="px-2" src="/instagram.png" />
              <img src="/twitter.png" />
              <img className="px-2" src="/linkedin.png" /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
