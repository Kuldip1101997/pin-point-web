import React, { useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { GrLinkNext } from "react-icons/gr";
import ProductPopup from "./ProductPopup";

const ProductsPage = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const openPopup = (item, category) => {
    setSelectedItem({ ...item, category: category });
    setShowPopup(true);
  };

  const closePopup = () => {
    setSelectedItem(null);
    setShowPopup(false);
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

  const ourProducts = [
    {
      url: "/templateImage.png",
    },
  ];

  const Product = [
    {
      category: "Mobile phones",
      img: "/phone.png",
      name: "Mobile phones",
      desc: "Explore Now!",
    },
    {
      category: "Laptops",
      img: "/Rectangle-8.png",
      name: "Laptops",
      desc: "Explore Now!",
    },
    {
      category: "Television",
      img: "/television.png",
      name: "Television",
      desc: "Explore Now!",
    },
    {
      category: "Home-Theatre",
      img: "/emply.png",
      name: "Home Theater",
      desc: "Explore Now!",
    },
    {
      category: "Bikes",
      img: "/bicycle.png",
      name: "Bikes",
      desc: "Explore Now!",
    },
    {
      category: "Tablets",
      img: "/tablets.png",
      name: "Tablets",
      desc: "Explore Now!",
    },
    {
      category: "Speaker",
      img: "/speakers.png",
      name: "Speakers",
      desc: "Explore Now!",
    },

    {
      category: "Charger",
      img: "/charger.png",
      name: "Accessories",
      desc: "Explore Now!",
    },
  ];

  const Repairing = [
    {
      category: "Mobile phones",
      img: "/mobile-phones.png",
      name: "Mobile phones",
      desc: "Explore Now!",
    },
    {
      category: "Laptop",
      img: "/laptop-repair.png",
      name: "Laptops",
      desc: "Explore Now!",
    },
    {
      category: "Tablets",
      img: "/tablets-repair.png",
      name: "Tablets",
      desc: "Explore Now!",
    },
    {
      category: "Telvesion",
      img: "/television-repair.png",
      name: "Television",
      desc: "Explore Now!",
    },
  ];

  return (
    <div className="w-full bg-white ">
      <div className="md:min-h-screen  ">
        <section id="hero" className="md:px-[100px] md:pt-16">
          <div className="bg-[#ACACAC] grid grid-cols-1 md:grid-cols-2 md:gap-6">
            <div className="flex flex-col justify-center items-start py-5 md:px-0 px-5">
              <p className="text-black md:text-6xl md:pl-20 text-2xl md:leading-[70px] font-black Poppins md:w-full md:pr-20 w-[250px]  md:py-10 py-3  ">
                Some of our Best Products
              </p>
              {/* <p className="text-[#191818] md:text-[32px] text-xl font-normal my-6 Poppins mb-5 md:pl-5 pl-0 md:leading-[45px] leading-[30px]">
                                Lorem ipsum dolor sit amet consectetur.
                            </p> */}
              {/* <div className="md:pl-20 pl-5 text-center md:text-left">
                <button className="text-white md:text-2xl sm:text-xl  font-medium Poppins my-6 bg-black md:h-16 h-12 w-60 rounded-[10px]">
                  Shop with us
                </button>
              </div> */}
            </div>
            <div className="relative">
              <Carousel
                responsive={responsive}
                autoPlay={true}
                infinite={true}
                arrows={false}
              >
                {ourProducts.map((d, i) => (
                  <div className="md:sliders" key={i}>
                    <img
                      className=" md:h-[600px] w-full object-contain  mx-auto lg:object-cover "
                      src={d?.url}
                      alt={`Product ${i}`}
                    />
                  </div>
                ))}
              </Carousel>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="bg-white md:px-[100px] px-5 mx-auto py-8 md:py-16"
        >
          <p className="text-black md:text-[30px] text-2xl font-black mb-8 md:mb-12 Poppins ">
            Product for Sales
          </p>
          <div className="max-w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 ">
            {Product?.map((item, i) => (
              <div key={i} className="pb-8 ">
                <div className="h-44  md:h-96 relative  rounded-lg overflow-hidden flex justify-start items-center">
                  <img
                    className="h-full w-full sm:h object-cover"
                    src={item?.img}
                    alt={item?.name}
                  />
                </div>
                <div className="mt-4">
                  <p className="text-custom-black text-xl md:text-2xl font-medium Poppins mb-2">
                    {item?.name}
                  </p>
                  <div className="bg-black inline-block p-2 rounded-xl ">
                    <button
                      onClick={() => openPopup(item, item?.category)}
                      className="text-white text-sm md:text-lg font-medium Poppins"
                    >
                      View All
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div>
          <section
            id="services"
            className="bg-[#EBD96B] md:px-[100px] px-5 mx-auto py-8 md:py-16  "
          >
            {/* pb-5 */}
            <p className="text-black md:text-[30px] text-2xl font-black mb-8 md:mb-12 Poppins">
              Repair Services
            </p>
            <div className="max-w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
              {/* flex overflow-x-auto grid md:grid-cols-4 grid-cols-1 */}
              {/* flex overflow-x-auto overflow-y-hidden no-scrollbar pb-10*/}
              {Repairing?.map((item, i) => (
                <div key={i} className="pb-8">
                  <div className="h-44 md:h-96 relative rounded-lg overflow-hidden">
                    <img
                      className="h-full w-full object-cover"
                      src={item?.img}
                      alt={item?.name}
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-custom-black text-xl md:text-2xl font-medium Poppins mb-2">
                      {item.name}
                    </p>
                    {/* <div className="bg-black inline-block p-2 rounded-xl ">
                      <p className="text-white text-base md:text-lg font-medium Poppins">
                        {item?.desc}
                      </p>
                    </div> */}
                  </div>
                </div>
              ))}
              {showPopup && selectedItem && (
                <ProductPopup
                  item={selectedItem}
                  category={selectedItem.category}
                  onClose={closePopup}
                  isOpen={showPopup}
                />
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
