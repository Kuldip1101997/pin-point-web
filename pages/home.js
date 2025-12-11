import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
// import "react-multi-carousel/lib/styles.css";
// import "react-responsive-carousel/lib/styles/carousel.min.css";
import { GrLinkNext } from "react-icons/gr";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Settings } from "@mui/icons-material";
import validator from "validator";

import { useRouter } from "next/router";

const inter = Inter({ subsets: ["latin"] });

export default function Home(props) {
  const router = useRouter();

  const [anim, setAnim] = useState(false);
  const boxRef = useRef();

  const handleButtonClick = () => {
    router.push("/products");
    setTimeout(() => {
      var element = document.querySelector("#hero");
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 1000);
  };

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 1,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const dates = [
    // {
    //     url: '/Rectangle-8.png'
    // },
    // {
    //     url: '/Rectangle-9.png'
    // },

    // {
    //     url: '/Rectangle-11.png'
    // },
    // {
    //     url: '/Rectangle-12.png'
    // }

    {
      url: "/Rectangle_25.png",
    },
  ];

  const products = [
    {
      url: "/mobile.jpg",
    },
    {
      url: "/laptop.jpg",
    },
  ];

  const services = [
    {
      url: "/television-repair.jpg",
    },
    {
      url: "/Rectangle-25.png",
    },
  ];

  const chooses = [
    {
      url: "/Rectangle_21.png",
    },
  ];

  const banner = [
    {
      url: "/laptop-mobile.jpg",
      name: "Laptops / Mobiles",
    },
    {
      url: "/motor.jpg",
      name: "Bikes",
    },
    {
      url: "/tv.jpg",
      name: "Smart TVs",
    },
  ];

  // const Product = [
  //     {
  //         img: '/Rectangle-7.png',
  //         name: 'Mobile phones',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-8.png',
  //         name: 'laptops',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-9.png',
  //         name: 'Tables',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-10.png',
  //         name: 'Television',
  //         desc: 'Explore Now!',
  //     },
  // {
  //     img: '/Rectangle-11.png',
  //     name: 'Home Cinemas',
  //     desc: 'Explore Now!',
  // },
  // {
  //     img: '/Rectangle-12.png',
  //     name: 'Home Cinemas',
  //     desc: 'Explore Now!',
  // },
  // {
  //     img: '/Rectangle-13.png',
  //     name: 'Home Cinemas',
  //     desc: 'Explore Now!',
  // },
  // {
  //     img: '/Rectangle-14.png',
  //     name: 'Accessories',
  //     desc: 'Explore Now!',
  // }
  // ]

  // const Repairing = [
  //     {
  //         img: '/Rectangle-13.png',
  //         name: 'Mobile phones',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-14.png',
  //         name: 'laptops',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-9.png',
  //         name: 'Tables',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-13.png',
  //         name: 'Mobile phones',
  //         desc: 'Explore Now!',
  //     },
  // ]

  // const Accesories = [
  //     {
  //         img: '/Rectangle-15.png',
  //         name: 'Watches',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-16.png',
  //         name: 'Headphones',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-17.png',
  //         name: 'Earbuds',
  //         desc: 'Explore Now!',
  //     },
  //     {
  //         img: '/Rectangle-15.png',
  //         name: 'Watches',
  //         desc: 'Explore Now!',
  //     },
  // ]

  const [isEmpty, setIsEmpty] = useState(false);
  const [userDetail, setUserDetail] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkIsEmpty = () => {
    console.log(userDetail);
    if (!(userDetail.name && userDetail.email && userDetail.message)) {
      setIsEmpty(true);
      return true;
    } else {
      setIsEmpty(false);
      return false;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!checkIsEmpty()) {
      if (!validator.isEmail(userDetail.email)) {
        toast("Please, enter a valid email!");
        return;
      }
      // emailjs.send(
      //     "service_h2awa38",
      //     "template_211ncjr",
      //     {
      //         name: userDetail.name,
      //         email: userDetail.email,
      //         message: userDetail.message,
      //     },
      //     "fTCgq94VjIMZFMMIn"
      // );
      // setIsEmpty(false)

      setUserDetail({
        name: "",
        email: "",
        message: "",
      });
      toast("succesfully saved");
      // props.toaster({
      //     type: "success",
      //     message: "succesfully saved",
      // });
    }
  };

  return (
    <div className="w-full bg-black no-scrollbar">
      <div className="bg-black md:min-h-screen ">
        <section id="hero" className="py-5 md:px-[100px]  ">
          <div className="bg-black grid md:grid-cols-2 grid-cols-1 rounded-[30px]">
            <div className="flex flex-col justify-center items-start  py-5 ">
              <p className="text-black md:text-6xl md:pl-0 pl-5 text-2xl md:leading-[70px] font-black Poppins bg-white md:w-full md:pr-20 w-[250px]  md:py-5 py-3 rotate-[-1deg] md:mb-3 mb-3">
                Home of quality electronics products and repair services
              </p>
              {/* <p className="text-black md:text-5xl text-2xl  font-black Poppins mb-5 pl-5 md:w-[100px] md:!leading-[50px] !leading-[30px]"></p> */}
              {/* <p className="text-[#191818] md:text-[32px] text-xl font-normal Poppins mb-5  md:!leading-[45px] !leading-[30px]">
                                Live for Influential and Innovative Technology !
                            </p>
                            <div className="">
                                <button className="text-white md:text-3xl text-xl font-medium Poppins  bg-black md:h-16 h-12 w-60 rounded-[10px]">
                                    Shop with us
                                </button>
                            </div> */}
            </div>
            <div className="relative">
              <div className="">
                <Carousel
                  responsive={responsive}
                  autoPlay={true}
                  infinite={true}
                  autoPlaySpeed={5000}
                  arrows={false}
                >
                  {banner.map((d, i) => (
                    <div
                      className="sliders h-full flex justify-center items-center flex-col"
                      key={i}
                    >
                      <img
                        className="h-[200px] md:h-[600px] w-full object-contain my-6 mx-auto"
                        src={d?.url}
                        alt={`Product ${i}`}
                      />
                      <p className="text-black md:text-[30px] text-2xl font-black Poppins  md:pl-5 py-3 ">
                        {d.name}
                      </p>
                    </div>
                  ))}
                </Carousel>
              </div>
              {/* <img
                                className=" md:pt-10  object-contain"
                                src="/phone-images.png"
                            /> */}
              {/* <img className="absolute md:top-[45px] md:left-[24px] top-[5px] left-[10px] md:h-10 h-5 md:w-10 w-5" src="/star.png" />
                            <img className="absolute md:top-[70px] top-[17px] md:right-[150px] right-[70px] md:h-10 md:w-10 h-5 w-5" src="/star.png" />
                            <img className="absolute md:bottom-[20px] bottom-[30px] md:left-[60px] left-[30px md:h-10 md:w-10 h-5 w-5" src="/star.png" />
                            <img className="absolute right-[50px] bottom-[73px] h-10 w-10" src="/star.png" /> */}
            </div>
          </div>
        </section>

        {/* <section className="bg-custom-yellow h-20 w-full grid grid-cols-6">
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-1.png" />
                    </div>
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-2.png" />
                    </div>
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-3.png" />
                    </div>
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-4.png" />
                    </div>
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-5.png" />
                    </div>
                    <div className="flex justify-center items-center">
                        <img className="md:h-10 h-4 object-cover" src="/Rectangle-6.png" />
                    </div>
                </section> */}

        {/* <section id="ourProduct" className="bg-white md:px-10 px-5  "> */}
        {/* pb-5 */}
        {/* <p className="text-black md:text-4xl text-2xl  font-black  py-8 Poppins">Product for Sales</p>
                    <div className="max-w-7xl grid md:grid-cols-4 grid-cols-1 gap-10 "> */}
        {/* flex overflow-x-auto grid md:grid-cols-4 grid-cols-1 */}
        {/* flex overflow-x-auto overflow-y-hidden no-scrollbar pb-10*/}
        {/* {Product?.map((item, i) => (<div key={i} className="pb-16 "> */}
        {/* flex-shrink-0 w-80 */}
        {/* <img className="h-full w-full  object-cover rounded-[20px]" src={item?.img} />
                            <div className="flex justify-between items-center my-5">
                                <div>
                                    <p className="text-custom-black text-2xl font-medium Poppins">{item?.name}</p>
                                    <p className="text-custom-darksGray text-lg	 font-medium Poppins">{item?.desc}</p>
                                </div>
                                <div>
                                    <GrLinkNext className="h-5 w-5 text-custom-darkGrayA" />
                                </div>
                            </div> */}
        {/* </div>))} */}
        {/* </div>
                </section> */}

        <section
          id="productsforsale"
          className="grid md:grid-cols-2 grid-cols-1  "
        >
          <div className="md:order-1 order-2">
            <Carousel
              responsive={responsive}
              autoPlay={true}
              infinite={true}
              autoPlaySpeed={5000}
              arrows={false}
            >
              {/* itemClass='justify-center items-center' */}
              {products.map((d, i) => (
                <div className="slider" key={i}>
                  <img
                    className="md:h-[600px] md:w-[600px] w-full h-[300px]  object-cover"
                    src={d?.url}
                  />
                </div>
              ))}
            </Carousel>
          </div>
          <div
            id="products"
            className="bg-[#EBD96B] md:order-2 order-1 w-full h-full md:px-10 px-5 md:pr-[100px] md:py-16 py-5 md:mt-0 "
          >
            <p className="text-black md:text-[30px] text-2xl font-black Poppins  md:pl-5 py-3 ">
              Our Products
            </p>
            <p className="text-black md:text-2xl text-lg Poppins md:pt-5 pt-0 md:mx-6 ">
              At Pinpoint Chase, we offer an extensive range of top-quality
              electronics, both brand-new and fairly used. From cutting-edge
              mobile phones and laptops to Smart TVs, Home Cinemas, bicycles,
              and refrigerators, we've got it all. Choose from leading brands
              like Apple, Samsung, LG, Dell, and more. Our diverse selection
              ensures you find the perfect device to meet your needs. Explore
              our product range for the ultimate in electronic excellence.
            </p>
            <div>
              <button
                className="bg-white p-2 mt-4 border rounded-xl md:mx-6 text-black font-bold flex items-center space-x-2"
                onClick={handleButtonClick}
              >
                View all
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 45 45"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M37.7932 21.9104C38.0507 22.1682 38.1953 22.5177 38.1953 22.8821C38.1953 23.2465 38.0507 23.5959 37.7932 23.8537L26.7932 34.8537C26.6673 34.9888 26.5155 35.0972 26.3468 35.1723C26.1782 35.2475 25.9961 35.2879 25.8115 35.2912C25.6269 35.2944 25.4435 35.2605 25.2723 35.1913C25.101 35.1221 24.9455 35.0192 24.815 34.8886C24.6844 34.7581 24.5815 34.6026 24.5123 34.4313C24.4431 34.2601 24.4092 34.0767 24.4124 33.8921C24.4157 33.7075 24.4561 33.5254 24.5313 33.3568C24.6064 33.1881 24.7148 33.0363 24.8499 32.9104L33.5032 24.2571H7.48819C7.12352 24.2571 6.77378 24.1122 6.51592 23.8543C6.25805 23.5965 6.11319 23.2467 6.11319 22.8821C6.11319 22.5174 6.25805 22.1677 6.51592 21.9098C6.77378 21.6519 7.12352 21.5071 7.48819 21.5071H33.5032L24.8499 12.8537C24.7148 12.7279 24.6064 12.5761 24.5313 12.4074C24.4561 12.2387 24.4157 12.0567 24.4124 11.872C24.4092 11.6874 24.4431 11.504 24.5123 11.3328C24.5815 11.1616 24.6844 11.0061 24.815 10.8755C24.9455 10.7449 25.101 10.642 25.2723 10.5729C25.4435 10.5037 25.6269 10.4697 25.8115 10.473C25.9961 10.4762 26.1782 10.5167 26.3468 10.5918C26.5155 10.667 26.6673 10.7753 26.7932 10.9104L37.7932 21.9104Z"
                      fill="black"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </section>

        <section
          onMouseEnter={() => {
            setAnim(false);
          }}
          id="services"
          className="grid md:grid-cols-2 grid-cols-1  w-full "
        >
          <div className="bg-[white] w-full h-full md:pr-10 pr-5 md:pl-[100px] md:py-16 py-5 md:px-0 px-5 md:mt-0 ">
            <p className="text-black md:text-[30px] text-2xl font-black Poppins py-3">
              Our Repair services
            </p>
            <p className="text-black md:text-2xl text-lg Poppins md:pt-5 ">
              At Pinpoint Chase, we're your trusted destination for electronic
              product repairs. Whether it's phones, TVs, laptops, or other
              devices, we bring them back to life with precision and care. Our
              high-standard repairs are backed by an unbeatable guarantee,
              ensuring your satisfaction and peace of mind. When you choose
              Pinpoint Chase, you choose quality and reliability. We fix it
              right, every time.
            </p>
            <div>
              <button
                className="bg-[#EBD96B] p-2 mt-4 border rounded-xl  text-black font-bold flex items-center space-x-2"
                onClick={handleButtonClick}
              >
                View all
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 45 45"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M37.7932 21.9104C38.0507 22.1682 38.1953 22.5177 38.1953 22.8821C38.1953 23.2465 38.0507 23.5959 37.7932 23.8537L26.7932 34.8537C26.6673 34.9888 26.5155 35.0972 26.3468 35.1723C26.1782 35.2475 25.9961 35.2879 25.8115 35.2912C25.6269 35.2944 25.4435 35.2605 25.2723 35.1913C25.101 35.1221 24.9455 35.0192 24.815 34.8886C24.6844 34.7581 24.5815 34.6026 24.5123 34.4313C24.4431 34.2601 24.4092 34.0767 24.4124 33.8921C24.4157 33.7075 24.4561 33.5254 24.5313 33.3568C24.6064 33.1881 24.7148 33.0363 24.8499 32.9104L33.5032 24.2571H7.48819C7.12352 24.2571 6.77378 24.1122 6.51592 23.8543C6.25805 23.5965 6.11319 23.2467 6.11319 22.8821C6.11319 22.5174 6.25805 22.1677 6.51592 21.9098C6.77378 21.6519 7.12352 21.5071 7.48819 21.5071H33.5032L24.8499 12.8537C24.7148 12.7279 24.6064 12.5761 24.5313 12.4074C24.4561 12.2387 24.4157 12.0567 24.4124 11.872C24.4092 11.6874 24.4431 11.504 24.5123 11.3328C24.5815 11.1616 24.6844 11.0061 24.815 10.8755C24.9455 10.7449 25.101 10.642 25.2723 10.5729C25.4435 10.5037 25.6269 10.4697 25.8115 10.473C25.9961 10.4762 26.1782 10.5167 26.3468 10.5918C26.5155 10.667 26.6673 10.7753 26.7932 10.9104L37.7932 21.9104Z"
                      fill="black"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <div className="">
            <Carousel
              responsive={responsive}
              autoPlay={true}
              infinite={true}
              autoPlaySpeed={5000}
              arrows={false}
            >
              {/* itemClass='justify-center items-center' */}
              {services.map((d, i) => (
                <div className="slider" key={i}>
                  <img
                    className="md:h-[600px] md:w-[600px] w-full h-[300px] object-cover"
                    src={d?.url}
                  />
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        {/* <section id="repairing" className="bg-white md:px-10 px-5 "> */}
        {/* pb-5 */}
        {/* <p className="text-black md:text-4xl text-2xl font-black  py-8 Poppins">Repairing</p>
                    <div className="max-w-7xl grid md:grid-cols-4 grid-cols-1 gap-10 "> */}
        {/* grid md:grid-cols-4 grid-cols-1 */}
        {/* flex overflow-x-auto overflow-y-hidden pb-10 no-scrollbar */}
        {/* {Repairing?.map((item, i) => (<div key={i} className="pb-16 "> */}
        {/* flex-shrink-0 w-80 */}
        {/* <img className="h-full w-full  object-cover rounded-[20px]" src={item?.img} />
                            <div className="flex justify-between items-center my-5">
                                <div>
                                    <p className="text-custom-black text-2xl font-medium Poppins">{item?.name}</p>
                                    <p className="text-custom-darksGray text-lg	 font-medium Poppins">{item?.desc}</p>
                                </div>
                                <div>
                                    <GrLinkNext className="h-5 w-5 text-custom-darkGrayA" />
                                </div> */}
        {/* </div> */}
        {/* </div>))} */}
        {/* </div>
                </section> */}

        {/* <section id="accessorie" className="bg-white md:px-10 px-5"> */}
        {/* pb-5  */}
        {/* <p className="text-black md:text-4xl text-2xl font-black  py-8 Poppins">Accesories</p>
                    <div className="max-w-7xl grid md:grid-cols-4 grid-cols-1  gap-10 "> */}
        {/* grid md:grid-cols-4 grid-cols-1 */}
        {/* flex overflow-x-auto overflow-y-hidden pb-10 no-scrollbar */}
        {/* {Accesories?.map((item, i) => (<div key={i} className=" pb-16 "> */}
        {/* flex-shrink-0 w-80 */}
        {/* <img className="h-full w-full  object-cover rounded-[20px]" src={item?.img} />
                            <div className="flex justify-between items-center my-5">
                                <div>
                                    <p className="text-custom-black text-2xl font-medium Poppins">{item?.name}</p>
                                    <p className="text-custom-darksGray text-lg	 font-medium Poppins">{item?.desc}</p>
                                </div>
                                <div>
                                    <GrLinkNext className="h-5 w-5 text-custom-darkGrayA" />
                                </div>
                            </div>
                        </div>))} */}
        {/* </div> */}
        {/* </section> */}

        <section
          id="aboutUs"
          className="grid md:grid-cols-2 grid-cols-1 w-full "
        >
          <div className="md:order-1 order-2">
            {/* <Carousel
                            responsive={responsive}
                            autoPlay={true}
                            infinite={true}
                        > */}
            {/* itemClass='justify-center items-center' */}
            {dates.map((d, i) => (
              <div className="slider" key={i}>
                <img
                  className="md:h-[600px] md:w-[600px] w-full h-[300px] object-cover"
                  src={d?.url}
                />
              </div>
            ))}
            {/* </Carousel> */}
          </div>
          <div className="bg-[#EBD96B] w-full md:order-2 order-1 md:px-10 md:pr-[100px] px-5 md:py-16 py-5 md:mt-0 ">
            <p className=" text-black md:text-[30px] text-2xl font-black Poppins  md:pl-5 py-3">
              About us
            </p>
            <p className="text-black md:text-2xl text-lg Poppins md:pt-5 md:pl-5  ">
              At Pinpoint Chase, we pride ourselves on being your go-to source
              for top-quality electronic products, including mobile phones,
              laptops, Smart TVs, Home Cinemas, bicycles, fridges, and so much
              more. Whether you're in search of brand-new, cutting-edge
              technology or looking for great deals on fairly used items, we've
              got you covered. We offer a vast selection of products (both
              wholesale & retail) from a wide range of brands to cater to your
              every need.
            </p>
          </div>
        </section>

        <section
          onMouseEnter={() => {
            setAnim(true);
          }}
          ref={boxRef}
          id="choosepinpoint"
          className="grid md:grid-cols-2 grid-cols-1 w-full group"
        >
          <div className="bg-[white] w-full h-full md:px-10 md:pl-[100px] px-5 md:py-16 py-5 md:mt-0 mt-5 ">
            <p className="text-black md:text-[30px] text-2xl font-black Poppins  md:w-full w-[250px]  py-3 rotate-[-1deg]">
              Why Choose Pinpoint Chase?
            </p>
            {/* text-black md:text-2xl text-lg Poppins pt-5 md:w-[400px] w-[300px] */}
            <ul
              className={`text-black md:text-2xl text-lg Poppins pt-5 md:w-full w-[300px] md:scale-0  ${
                anim && "md:scale-100 md:duration-1000"
              } `}
            >
              <li className="list-disc flex justify-start items-center ">
                <img src="/service.png" className="h-10 w-10" />
                <p className="text-black md:text-2xl text-lg font-medium Poppins pl-4  ">
                  Quality Products and Services
                </p>
              </li>

              <li className="list-disc flex justify-start items-center mt-5	 ">
                <img src="/variety.png" className="h-10 w-10" />
                <p className="text-black md:text-2xl text-lg font-medium Poppins pl-4">
                  Wide Variety of Branded products
                </p>
              </li>

              <li className="list-disc flex justify-start items-center mt-5	">
                <img src="/save.png" className="h-10 w-10" />
                <p className="text-black md:text-2xl text-lg font-medium Poppins pl-4">
                  Competitive Pricing
                </p>
              </li>

              <li className="list-disc flex justify-start items-center mt-5	">
                <img src="/customer-service.png" className="h-10 w-10" />
                <p className="text-black md:text-2xl text-lg font-medium Poppins pl-4">
                  Exceptional Customer Service.
                </p>
              </li>

              <li className="list-disc flex justify-start items-center mt-5	">
                <img src="/credit-card.png" className="h-10 w-10" />
                <p className="text-black md:text-2xl text-lg font-medium Poppins pl-4">
                  Secure Shopping
                </p>
              </li>
            </ul>

            <div></div>
          </div>
          <div className="">
            {/* <Carousel responsive={responsive} autoPlay={true} infinite={true}> */}
            {/* itemClass='justify-center items-center' */}
            {chooses.map((d, i) => (
              <div className="slider" key={i}>
                <img
                  className="md:h-[600px] md:w-[600px] w-full h-[300px] object-cover"
                  src={d?.url}
                />
              </div>
            ))}
            {/* </Carousel> */}
          </div>
        </section>

        <section
          id="contact"
          className="w-full flex justify-center items-center bg-custom-yellow "
          // style={{
          //   backgroundImage: `url("Background.png")`,
          //   backgroundSize: "100% 100%",
          //   objectFit: "cover",
          // }}
        >
          <div className="grid md:grid-cols-2 grid-cols-1 md:px-28 md:py-16 relative">
            <p className="md:block hidden text-[#303234] font-black text-center w-full z-50 top-24 text-[30px] Poppins absolute ">
              Contact Us{" "}
            </p>
            <div
              className="flex flex-col justify-center items-center md:py-20 py-5 md:px-0 px-5 bg-white"
              // style={{
              //   backgroundImage: `url("Background-2.png")`,
              //   backgroundSize: "100% 100%",
              //   objectFit: "cover",
              // }}
            >
              <p className="md:hidden block text-[#303234] font-black  text-2xl w-full z-50 top-24 text-[30px]  Poppins  ">
                Contact Us{" "}
              </p>
              {/* <img className="h-full w-full object-cover" src="/Background-2.png" /> */}

              <input
                className="h-12 pl-5 bg-custom-lightGray rounded-lg md:w-96 w-full outline-none text-black font-normal	text-lg md:mt-10 mt-5"
                type="text"
                placeholder="Name"
                value={userDetail.name}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    name: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.name === "" && (
                <p className="text-red-700 mt-1 text-left md:w-96 w-full">
                  Name is required
                </p>
              )}
              <input
                className="h-12 pl-5 bg-custom-lightGray rounded-lg md:w-96 w-full outline-none text-black font-normal	text-lg md:mt-10 mt-5"
                type="text"
                placeholder="Email"
                value={userDetail.email}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    email: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.email === "" && (
                <p className="text-red-700 mt-1 text-left md:w-96 w-full">
                  Email is required
                </p>
              )}
              <textarea
                className="pl-5 bg-custom-lightGray rounded-lg md:w-96 w-full outline-none text-black font-normal	text-lg md:mt-10 mt-5"
                type="text"
                rows={5}
                placeholder="what you wanna say ?"
                value={userDetail.message}
                onChange={(text) => {
                  setUserDetail({
                    ...userDetail,
                    message: text.target.value,
                  });
                }}
              />
              {isEmpty && userDetail.message === "" && (
                <p className="text-red-700 mt-1 text-left md:w-96 w-full">
                  Message is required
                </p>
              )}

              <button
                className="text-black md:text-2xl text-xl font-bold Poppins  bg-custom-yellow md:h-14 h-12 w-48 mt-10"
                onClick={submit}
              >
                Submit
              </button>
            </div>
            <div className="flex justify-center items-center w-full relative ">
              <div
                // style={{
                //   backgroundImage: `url("Background.png")`,
                //   backgroundSize: "100% 100%",
                //   objectFit: "cover",
                // }}
                className=" md:w-[400px] w-full md:h-[400px] h-full absolute flex justify-center bg-white items-center flex-col p-5 rounded-lg"
              >
                {/* <p className="text-black font-semibold text-5xl popins">Info</p> */}
                <p className="text-black popins md:text-xl text-lg text-start w-full leading-10 font-medium ">
                  Address: 16A Salmons Way , RM13 9UL
                </p>
                <p className="text-black popins font-medium md:text-xl text-lg text-start w-full leading-10 ">
                  Business Tel:
                  <a href="tel:+44 7460 669688">+44 7460 669688</a>
                </p>
                <p className="text-black popins font-medium md:text-xl text-lg text-start w-full leading-10 ">
                  Email:
                  <a href="mailto:info@pinpointchase.co.88">
                    info@pinpointchase.co.uk
                  </a>
                </p>
              </div>
              <img
                className="h-full w-full object-cover"
                src="/Background-1.png"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
