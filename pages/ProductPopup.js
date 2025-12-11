import React from "react";
import Rating from "react-rating-stars-component";
import Modal from "react-modal";

const ProductPopup = ({ category, item, onClose, isOpen }) => {
  const mobileData = [
    {
      mobile_image: "/mobile.jpg",
      description:
        "A powerful and sleek smartphone with a high-resolution display and advanced camera features.",
      rating: 4.5,
      name: "Phoenix X",
    },
    {
      mobile_image: "/mobile.jpg",
      description:
        "An affordable yet feature-rich smartphone for everyday use.",
      rating: 4.0,
      name: "SwiftWave A3",
    },
    {
      mobile_image: "/mobile.jpg",
      description:
        "A flagship phone with cutting-edge technology and a stunning design.",
      rating: 4.8,
      name: "Nebula Elite",
    },
    {
      mobile_image: "/mobile.jpg",
      description:
        "A budget-friendly mobile with decent performance and a long-lasting battery.",
      rating: 3.7,
      name: "Zephyr Lite",
    },
    {
      mobile_image: "/mobile.jpg",
      description:
        "A gaming-oriented mobile with a high refresh rate display and exceptional performance.",
      rating: 4.6,
      name: "Pulse Pro",
    },
    {
      mobile_image: "/mobile.jpg",
      description:
        "An elegant and compact mobile known for its excellent camera system.",
      rating: 4.4,
      name: "Luna Vision",
    },
  ];

  const laptopData = [
    {
      laptop_image: "/laptop.jpg",
      description:
        "A high-performance laptop with a powerful processor and a sleek design, perfect for professional use.",
      rating: 4.6,
      name: "Quantum Blaze",
    },
    {
      laptop_image: "/laptop.jpg",
      description:
        "An affordable and lightweight laptop, ideal for students and everyday tasks.",
      rating: 4.0,
      name: "Orion Flex",
    },
    {
      laptop_image: "/laptop.jpg",
      description:
        "A gaming laptop with a high refresh rate display and dedicated graphics for immersive gaming experiences.",
      rating: 4.7,
      name: "Vortex Gaming",
    },
    {
      laptop_image: "/laptop.jpg",
      description:
        "A premium laptop with a 4K display and exceptional audio quality for multimedia enthusiasts.",
      rating: 4.8,
      name: "Eclipse Pro",
    },
    {
      laptop_image: "/laptop.jpg",
      description:
        "A compact and ultra-portable laptop with long battery life for professionals on the go.",
      rating: 4.5,
      name: "Zenith Portico",
    },
    {
      laptop_image: "/laptop.jpg",
      description:
        "A rugged and durable laptop designed for outdoor use, resistant to water and dust.",
      rating: 4.2,
      name: "Titan Rugged",
    },
  ];

  const televisionData = [
    {
      television_image: "/tv.jpg",
      description:
        "A high-quality smart television with a large display and stunning 4K resolution for immersive viewing experiences.",
      rating: 4.7,
      name: "Television Model 1",
    },
    {
      television_image: "/tv.jpg",
      description:
        "A budget-friendly LED TV with HD resolution, perfect for small living spaces and bedrooms.",
      rating: 3.9,
      name: "Television Model 2",
    },
    {
      television_image: "/tv.jpg",
      description:
        "A premium OLED television with exceptional color accuracy and a slim design for home theater enthusiasts.",
      rating: 4.9,
      name: "Television Model 3",
    },
    {
      television_image: "/tv.jpg",
      description:
        "A smart TV with built-in streaming services and voice control for convenient entertainment.",
      rating: 4.5,
      name: "Television Model 4",
    },
    {
      television_image: "/tv.jpg",
      description:
        "A 8K QLED television with a high refresh rate, perfect for gaming and sports enthusiasts.",
      rating: 4.8,
      name: "Television Model 5",
    },
    {
      television_image: "/tv.jpg",
      description:
        "A compact and portable television with a built-in DVD player for on-the-go entertainment.",
      rating: 3.7,
      name: "Television Model 6",
    },
  ];

  const homeTheaterData = [
    {
      home_theater_image: "/home-theatre.png",
      description:
        "A complete home theater system with a 4K projector and surround sound for an authentic cinematic experience at home.",
      rating: 4.8,
      name: "Home Theater System 1",
    },
    {
      home_theater_image: "/home-theatre.png",
      description:
        "A budget-friendly soundbar and subwoofer combo for enhancing your TV's audio without breaking the bank.",
      rating: 3.9,
      name: "Home Theater System 2",
    },
    {
      home_theater_image: "/home-theatre.png",
      description:
        "A high-end home theater system with 7.1 surround sound and support for the latest audio formats and streaming services.",
      rating: 4.9,
      name: "Home Theater System 3",
    },
    {
      home_theater_image: "/home-theatre.png",
      description:
        "A compact and wireless home theater system with Bluetooth connectivity for hassle-free setup and streaming.",
      rating: 4.5,
      name: "Home Theater System 4",
    },
    {
      home_theater_image: "/home-theatre.png",
      description:
        "A home theater projector with 3D capabilities and a large screen for an immersive viewing experience.",
      rating: 4.6,
      name: "Home Theater System 5",
    },
    {
      home_theater_image: "/home-theatre.png",
      description:
        "An entry-level home theater system with basic components for simple and affordable setup.",
      rating: 3.7,
      name: "Home Theater System 6",
    },
  ];

  const bikesData = [
    {
      bicycle_image: "/motor.jpg",
      description:
        "A high-performance road bike with a lightweight frame and advanced gear system for long-distance cycling.",
      rating: 4.7,
      name: "Bicycle Model 1",
    },
    {
      bicycle_image: "/motor.jpg",
      description:
        "An affordable mountain bike designed for off-road adventures and rough terrains.",
      rating: 4.0,
      name: "Bicycle Model 2",
    },
    {
      bicycle_image: "/motor.jpg",
      description:
        "A hybrid bicycle suitable for both city commuting and leisure rides, offering versatility and comfort.",
      rating: 4.6,
      name: "Bicycle Model 3",
    },
    {
      bicycle_image: "/motor.jpg",
      description:
        "A folding bicycle for convenient storage and portability, perfect for urban commuters.",
      rating: 4.4,
      name: "Bicycle Model 4",
    },

    {
      bicycle_image: "/motor.jpg",
      description:
        "A cruiser bicycle with a relaxed design and comfortable seating, ideal for leisurely rides along the beach.",
      rating: 4.5,
      name: "Bicycle Model 5",
    },
    {
      bicycle_image: "/motor.jpg",
      description:
        "A children's bicycle with safety features and vibrant colors to make learning to ride fun and safe.",
      rating: 4.2,
      name: "Bicycle Model 6",
    },
  ];
  const tabletsData = [
    {
      tablets_image: "/tablets.png",
      description:
        "A modern dining table with a sleek design and ample seating, perfect for family gatherings and dinner parties.",
      rating: 4.8,
      name: "Tablets Model 1",
    },
    {
      tablets_image: "/tablets.png",
      description:
        "A space-saving coffee table with storage options, ideal for small living rooms and apartments.",
      rating: 4.0,
      name: "Tablets Model 2",
    },
    {
      tablets_image: "/tablets.png",
      description:
        "A classic wooden table with a timeless design, suitable for both formal and casual settings.",
      rating: 4.6,
      name: "Tablets Model 3",
    },
    {
      tablets_image: "/tablets.png",
      description:
        "A versatile folding table for outdoor picnics and events, designed for easy transport and setup.",
      rating: 4.4,
      name: "Tablets Model 4",
    },
    {
      tablets_image: "/tablets.png",
      description:
        "A minimalist side table with clean lines, perfect for complementing contemporary interior designs.",
      rating: 4.5,
      name: "Tablets Model 5",
    },
    {
      tablets_image: "/tablets.png",
      description:
        "A children's study table with an ergonomic design and adjustable features for comfortable learning.",
      rating: 4.2,
      name: "Tablets Model 6",
    },
  ];
  const speakerData = [
    {
      speaker_image: "/speakers.png",
      description:
        "A premium wireless speaker with crystal clear sound and deep bass, perfect for music enthusiasts and parties.",
      rating: 4.7,
      name: "SoundWave Elite",
    },
    {
      speaker_image: "/speakers.png",
      description:
        "A portable Bluetooth speaker with waterproof and shockproof features, ideal for outdoor adventures and beach parties.",
      rating: 4.3,
      name: "AquaBeats Pro",
    },
    {
      speaker_image: "/speakers.png",
      description:
        "A smart speaker with voice assistant integration and smart home control, enhancing your home automation experience.",
      rating: 4.9,
      name: "SmartSound Hub",
    },
    {
      speaker_image: "/speakers.png",
      description:
        "A compact and stylish desktop speaker with vibrant LED lights, creating an immersive audiovisual experience.",
      rating: 4.5,
      name: "GlowSound Fusion",
    },
    {
      speaker_image: "/speakers.png",
      description:
        "A high-power party speaker with DJ lights and karaoke function, making it perfect for lively gatherings and celebrations.",
      rating: 4.8,
      name: "PartyPulse 5000",
    },
    {
      speaker_image: "/speakers.png",
      description:
        "A budget-friendly speaker with impressive sound quality, suitable for casual listening and small gatherings.",
      rating: 4.1,
      name: "LiteTunes Plus",
    },
  ];

  const chargerData = [
    {
      charger_image: "/charger.png",
      description:
        "A high-speed USB charger with multiple ports for charging smartphones, tablets, and other devices simultaneously.",
      rating: 4.8,
      name: "Charger Model 1",
    },
    {
      charger_image: "/charger.png",
      description:
        "A wireless charger pad compatible with a wide range of devices, offering convenient and cable-free charging.",
      rating: 4.2,
      name: "Charger Model 2",
    },
    {
      charger_image: "/charger.png",
      description:
        "A portable power bank with a high capacity and fast-charging capabilities, ideal for on-the-go users.",
      rating: 4.7,
      name: "Charger Model 3",
    },
    {
      charger_image: "/charger.png",
      description:
        "A laptop charger with universal compatibility and efficient power delivery for various laptop models.",
      rating: 4.5,
      name: "Charger Model 4",
    },
    {
      charger_image: "/charger.png",
      description:
        "A car charger adapter for charging devices on the road, featuring multiple USB ports and quick charging support.",
      rating: 4.6,
      name: "Charger Model 5",
    },
    {
      charger_image: "/charger.png",
      description:
        "A solar charger for outdoor enthusiasts, providing a renewable energy source for smartphones and gadgets.",
      rating: 4.0,
      name: "Charger Model 6",
    },
  ];

  const getCategoryData = (category) => {
    switch (category) {
      case "Mobile phones":
        return mobileData;
      case "Laptops":
        return laptopData;
      case "Television":
        return televisionData;
      case "Home-Theatre":
        return homeTheaterData;
      case "Bikes":
        return bikesData;
      case "Tablets":
        return tabletsData;
      case "Speaker":
        return speakerData;
      case "Charger":
        return chargerData;
      default:
        return [];
    }
  };

  const getCategoryKey = (category) => {
    switch (category) {
      case "Mobile phones":
        return "mobile_image";
      case "Laptops":
        return "laptop_image";
      case "Television":
        return "television_image";
      case "Home-Theatre":
        return "home_theater_image";
      case "Bikes":
        return "bicycle_image";
      case "Tablets":
        return "tablets_image";
      case "Speaker":
        return "speaker_image";
      case "Charger":
        return "charger_image";
      default:
        return "";
    }
  };

  const getCategoryHeading = (category) => {
    switch (category) {
      case "Mobile phones":
        return "Mobile Phones";
      case "Laptops":
        return "Laptops";
      case "Television":
        return "Televisions";
      case "Home-Theatre":
        return "Home Theatres";
      case "Bikes":
        return "Bikes";
      case "Tablets":
        return "Tablets";
      case "Speaker":
        return "Speakers";
      case "Charger":
        return "Chargers";
      default:
        return "";
    }
  };

  const categoryData = getCategoryData(category);
  const imageKey = getCategoryKey(category);
  const categoryHeading = getCategoryHeading(category);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal-content z-50 "
    >
      <div className=" w-full h-screen my-10 flex items-center justify-center bg-gray-900 bg-opacity-75  ">
        <div className="bg-white p-4 md:p-8 h-[600px] lg:p-12 rounded-lg w-full overflow-hidden sm:max-w-screen-sm lg:max-w-screen-lg xl:max-w-screen-lg text-center relative ">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 md:top-4 md:right-4 bg-[#EBD96B] font-bold text-2xl text-black px-3 md:px-4 py-1 md:py-2 rounded-full"
          >
            X
          </button>
          <div className="text-black mb-4 md:mb-6 text-xl md:text-3xl lg:text-4xl font-bold">
            {categoryHeading}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 md:gap-6 lg:gap-8 overflow-auto h-full pb-5 no-scrollbar">
            {categoryData.map((product, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center bg-gray-100 p-4 rounded-lg mb-4"
              >
                <img
                  src={product[imageKey]}
                  alt={product.name}
                  className="w-32 h-32 object-cover rounded-lg mb-4 md:mb-0 md:mr-4"
                />
                <div className="flex flex-col items-center md:items-start w-full">
                  <span className="font-bold text-lg md:text-xl lg:text-2xl text-gray-800 mb-2">
                    {product.name}
                  </span>
                  <span className="text-gray-700 mb-2">
                    <Rating
                      count={5}
                      value={product.rating}
                      size={24}
                      edit={false}
                      isHalf={true}
                      emptyIcon={<i className="far fa-star text-gray-400" />}
                      halfIcon={
                        <i className="fa fa-star-half-alt text-[#12805D]" />
                      }
                      fullIcon={<i className="fa fa-star text-[#12805D]" />}
                    />
                  </span>
                  <p className="text-gray-700 text-start text-sm md:text-base">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProductPopup;
