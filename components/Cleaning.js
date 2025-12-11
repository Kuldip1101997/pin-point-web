import React from 'react'

const Cleaning = () => {
  return (
    <div className="bg-white">
      <section className="max-w-6xl mx-auto overflow-hidden">
        <h2 className="px-1.5 pb-6  text-center text-3xl leading-10 font-bold text-[#453283]">
          What is included in eMop cleaning?
        </h2>
        <div className="w-full flex flex-col gap-14 mb-8">
          <div className="flex border rounded-2xl flex-row">
            <div className="p-11 w-3/5 ">
              <div className="flex items-center ml-3">
                <img src="/assets/halls-icon.svg" alt="" />
                <h3 className="text-[#323C47] self-start text-2xl ml-6 font-bold ">
                  Bedroom, living, dining, office rooms
                </h3>
              </div>
              <ul className="mt-4 list-disc ">
                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Dusting all accessible surfaces
                </li>

                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Cleaning lighting appliances, and chandeliers{' '}
                </li>
              </ul>
            </div>
            <div>
              <img
                src="assets/bedroom.png"
                className="object-cover rounded-r-2xl	"
                alt=""
              />
            </div>
          </div>

          <div className="flex border rounded-2xl flex-row-reverse">
            <div className="p-11 w-3/5 ">
              <div className="flex items-center ml-3">
                <img src="/assets/bedroom2-icon.svg" alt="" />
                <h3 className="text-[#323C47] self-start text-2xl ml-6 font-bold ">
                  Halls and stairs{' '}
                </h3>
              </div>
              <ul className="mt-4 list-disc ">
                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Dusting all accessible surfaces{' '}
                </li>

                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Cleaning mirrors and glass surfaces{' '}
                </li>
              </ul>
            </div>
            <div>
              <img
                src="assets/halls.png"
                className="object-cover rounded-l-2xl	"
                alt=""
              />
            </div>
          </div>

          <div className="flex border rounded-2xl flex-row">
            <div className="p-11 w-3/5 ">
              <div className="flex items-center ml-3">
                <img src="/assets/kitchen-icon.svg" alt="" />
                <h3 className="text-[#323C47] self-start text-2xl ml-6 font-bold ">
                  Kitchen
                </h3>
              </div>
              <ul className="mt-4 list-disc ">
                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Cleaning all accessible surfaces from dust and grease (sink,
                  sink faucet, table surface, stove and kitchen equipment)
                </li>

                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Cleaning the front, upper and bottom kitchen facades{' '}
                </li>
              </ul>
            </div>
            <div>
              <img
                src="assets/kitchen.png"
                className="object-cover rounded-r-2xl	"
                alt=""
              />
            </div>
          </div>

          <div className="flex border rounded-2xl flex-row-reverse">
            <div className="p-11 w-3/5 ">
              <div className="flex items-center ml-3">
                <img src="/assets/bathroom-icon.svg" alt="" />
                <h3 className="text-[#323C47] self-start text-2xl ml-6 font-bold ">
                  Bathroom{' '}
                </h3>
              </div>
              <ul className="mt-4 list-disc ">
                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Washing and sanitizing the toilet, the sink and the bidet
                </li>

                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Cleaning and washing the shower and the tub{' '}
                </li>
              </ul>
            </div>
            <div>
              <img
                src="assets/bathroom.png"
                className="object-cover rounded-l-2xl	"
                alt=""
              />
            </div>
          </div>

          <div className="flex border rounded-2xl flex-row">
            <div className="p-11 w-3/5 ">
              <div className="flex items-center ml-3">
                <img src="/assets/office-icon.svg" alt="" />
                <h3 className="text-[#323C47] self-start text-2xl ml-6 font-bold ">
                  Bathroom{' '}
                </h3>
              </div>
              <ul className="mt-4 list-disc ">
                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Dusting of desks and computer equipment{' '}
                </li>

                <li className="text-[#323c47] font-normal text-base leading-6 py-2">
                  Vacuum cleaning carpets mopping the floor, and cleaning
                  skirting boards{' '}
                </li>
              </ul>
            </div>
            <div>
              <img
                src="assets/office.png"
                className="object-cover rounded-r-2xl	"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <div className="flex justify-center text-center items-center text-[#453283] text-base font-medium leading-6 bg-[#f9f8ff]">
        <div className="flex items-center ">
          <div className="flex leading-4 items-center">
            <img
              src="/assets/google2.png"
              alt=""
              className="h-10 w-10 mr-3 bg-transparent"
            />

            <span className="text-3xl font-semibold py-9">
              Google score 4.19999980926514
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cleaning
