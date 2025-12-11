import React from 'react'

const Service = () => {
  return (
    <div className="bg-white ">
      <div className="max-w-6xl mx-auto pt-28">
        <div className="">
          <h3 className="text-3xl font-semibold pb-5 text-[#42337e]">
            Our service in london
          </h3>

          <div className=" flex justify-between py-4 gap-4">
            <div className="w-1/4 border rounded-xl border-[#E6EBEF]">
              <img src="/assets/domestic-service.jpg" alt="" />
              <div className="px-4">
                <h3 className="font-bold text-2xl text-[#42337e] mb-2.5 mt-4 ">
                  Domestic cleaning
                </h3>
                <p className="font-normal pb-4 text-base leading-6 text-[#323C47]">
                  eMop agency in London can provide either a one-off or regular
                  domestic cleaning service. With the help of our service, you
                  can enjoy all the benefits of hiring professional domestic
                  cleaners while paying a fair price to clean all the rooms and
                  give you a spotless house.
                </p>
              </div>
            </div>

            <div className="w-1/4 border rounded-xl border-[#E6EBEF]">
              <img
                src="/assets/upholstery.png"
                className="w-[274px] h-[202px]"
                alt=""
              />
              <div className="px-4">
                <h3 className="font-bold text-2xl text-[#42337e] mb-2.5 mt-4 ">
                  Upholstery cleaning{' '}
                </h3>
                <p className="font-normal pb-4 text-base leading-6 text-[#323C47]">
                  The upholstery cleaning service from eMop eliminates surface
                  dirt that is visible, like dust and debris. Our cleaners will
                  also use specialised stain-removal chemicals to remove any
                  stains from your furniture. The cleaning solution offered by
                  eMop includes the elimination of offensive odours, which can
                  be a problem in particular if you have pets inside.
                </p>
              </div>
            </div>

            <div className="w-1/4 border rounded-xl border-[#E6EBEF]">
              <img
                src="/assets/regular.png"
                className="w-[274px] h-[202px]"
                alt=""
              />
              <div className="px-4">
                <h3 className="font-bold text-2xl text-[#42337e] mb-2.5 mt-4 ">
                  Regular cleaning{' '}
                </h3>
                <p className="font-normal pb-4 text-base leading-6 text-[#323C47]">
                  In addition to providing you with a thorough cleaning at a
                  time and day that suits you, our regular house cleaning
                  service sends the same cleaner to your home each week to give
                  you peace of mind and guarantee that your preferred routine is
                  clearly established.
                </p>
              </div>
            </div>

            <div className="w-1/4 border rounded-xl border-[#E6EBEF]">
              <img src="/assets/benefits.jpg" className="rounded-xl" alt="" />
              <div className="px-4">
                <h3 className="font-bold text-2xl text-[#42337e] mb-2.5 mt-4 ">
                  Deep cleaning{' '}
                </h3>
                <p className="font-normal pb-4 text-base leading-6 text-[#323C47]">
                  For one-off or recurring deep cleaning of your home, eMop
                  provides complete deep cleaning services in London and its
                  surroundings. When you delegate this chore to a pro cleaner,
                  it significantly relieves your workload.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Service
