export default function Header() {
    return (
      <>
        <div className="h-24 drop-shadow-md bg-[#023F42] w-full">
          <div className="flex max-w-6xl mx-auto h-full justify-between items-center">
            <h3 className="text-2xl flex align-middle  text-black z-50">
              <img src="/assets/logox2.png" alt="logo" className="w-24" />
            </h3>
            <div className="w-5/6 flex justify-between items-center">
              <div className="flex text-[#43347d]  items-center text-right">
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base py-2 hover:border-b-2 border-blue-900"
                  >
                    Home
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold py-2 text-base  hover:border-b-2 border-blue-900"
                  >
                    About us
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Services
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Get in Touch
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Blog
                  </a>
                </div>
                {/* <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Help
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Reclean guarantee
                  </a>
                </div>
                <div className="ml-6">
                  <a
                    href=""
                    className="font-bold text-base hover:border-b-2 border-blue-900 py-2"
                  >
                    Become a Cleaner
                  </a>
                </div> */}
              </div>
              <div className="">
                <a
                  href=""
                  className="p-3 text-[#42337e] rounded-lg text-base font-bold border-[#42337e] border
              "
                >
                  Sign In
                </a>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  