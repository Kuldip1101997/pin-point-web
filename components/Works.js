import React from 'react'

const Works = () => {
  return (
    <div className="bg-white pt-20 pb-7">
      <section className="max-w-6xl mx-auto flex flex-col justify-between items-start">
        <h2 className="mb-8 font-bold text-3xl leading-10 text-[#453283]">
          How eMop cleaning service works
        </h2>
        <div className="flex flex-row flex-wrap gap-5 justify-center ">
          <div className="flex flex-col items-center rounded-lg max-w-[360px] bg-[#F0EBFF] border-2 border-[#F0EBFF]">
            <img
              src="/assets/how_it_works_1.svg"
              className="w-40 bg-center my-6 "
              alt=""
            />
            <div className="bg-white full-height">
              <div className="pt-6 pb-8 px-2  grow rounded-b-sm">
                <h3 className="font-bold leading-8 text-[#453283] text-2xl ">
                  Submit your booking online
                </h3>
                <ul className="mt-2.5 px-5">
                  <li className="font-normal list-disc  text-base leading-6 text-[#323c47] my-1">
                    Enter postcode
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    Choose a type of cleaning
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    Select a cleaning schedule
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    Choose rooms to get an estimated price
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    Select additional cleaning services if you need them
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    Indicate the level of dirt in your property
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center rounded-lg max-w-[360px] bg-[#F0EBFF] border-2 border-[#F0EBFF]">
            <img
              src="/assets/how_it_works_2.svg"
              className="w-40 bg-center my-6 "
              alt=""
            />
            <div className="bg-white full-height">
              <div className="pt-6 pb-8 px-2  grow rounded-b-sm">
                <h3 className="font-bold leading-8 text-[#453283] text-2xl ">
                  Pay as You Go
                </h3>
                <ul className="mt-2.5 px-5">
                  <li className="font-normal list-disc  text-base leading-6 text-[#323c47] my-1">
                    The estimated amount of your booking will be held in your
                    bank account
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    You will only be charged after the cleaning session is
                    completed and according to the actual time a cleaner worked
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center rounded-lg max-w-[360px] bg-[#F0EBFF] border-2 border-[#F0EBFF]">
            <img
              src="/assets/how_it_works_3.svg  "
              className="w-40 bg-center my-6 "
              alt=""
            />
            <div className="bg-white full-height">
              <div className="pt-6 pb-8 px-2  grow rounded-b-sm">
                <h3 className="font-bold leading-8 text-[#453283] text-2xl ">
                  Manage your booking online
                </h3>
                <ul className="mt-2.5 px-5">
                  <li className="font-normal list-disc  text-base leading-6 text-[#323c47] my-1">
                    When you submit your cleaning request, your booking becomes
                    available to all cleaners in the system
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    When you make an appointment with a cleaner, we email you or
                    send a text message through the app
                  </li>
                  <li className="font-normal list-disc text-base leading-6 text-[#323c47] my-1">
                    You can use MyAccount on our website or the eMop App to keep
                    track of your booking
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Works
