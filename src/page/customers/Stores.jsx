import React from "react";
import {
  FaLocationDot,
  FaPhone,
  FaClock
} from "react-icons/fa6";

const Stores = () => {

  const stores = [
    {
      id: 1,
      name: "711 Tohon Port Harcourt",
      address: "GRA Phase 2, Port Harcourt, Nigeria",
      phone: "+234 812 345 6789",
      hours: "Mon - Sat • 9AM - 8PM",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8"
    },
    {
      id: 2,
      name: "711 Tohon Lagos",
      address: "Lekki Phase 1, Lagos, Nigeria",
      phone: "+234 901 234 5678",
      hours: "Mon - Sun • 10AM - 9PM",
      image:
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a"
    }
  ];

  return (
    <section className="min-h-screen bg-(--primary) dark:bg-(--primary) pt-20">

      {/* HERO */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
          alt="store"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        <div className="relative z-10 text-center px-4">

          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            711 Tohon
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Our Stores
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Visit our physical spaces and experience fashion,
            craftsmanship, and culture in person.
          </p>

        </div>
      </div>

      {/* STORES */}
      <div className="px-4 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8">

        {stores.map((store) => (

          <div
            key={store.id}
            className="bg-[#111111] overflow-hidden border border-gray-800 hover:border-yellow-500 duration-300"
          >

            {/* IMAGE */}
            <div className="overflow-hidden h-80">

              <img
                src={store.image}
                alt={store.name}
                className="w-full h-full object-cover hover:scale-105 duration-500"
              />

            </div>

            {/* CONTENT */}
            <div className="p-6">

              <h2 className="text-2xl font-semibold mb-6">
                {store.name}
              </h2>

              <div className="space-y-4 text-gray-300">

                {/* ADDRESS */}
                <div className="flex items-start gap-3">

                  <FaLocationDot className="text-yellow-500 mt-1" />

                  <p>{store.address}</p>

                </div>

                {/* PHONE */}
                <div className="flex items-center gap-3">

                  <FaPhone className="text-yellow-500" />

                  <p>{store.phone}</p>

                </div>

                {/* HOURS */}
                <div className="flex items-center gap-3">

                  <FaClock className="text-yellow-500" />

                  <p>{store.hours}</p>

                </div>

              </div>

              {/* BUTTON */}
              <button
                className="mt-8 border border-yellow-500 text-yellow-500 px-6 py-3 hover:bg-yellow-500 hover:text-black duration-300"
              >
                Get Directions
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* BOTTOM SECTION */}
      <div className="border-t border-gray-800 px-4 md:px-10 py-16 text-center">

        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Experience 711 Tohon Beyond The Screen
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Step into our curated spaces designed to merge
          timeless fashion with modern lifestyle.
        </p>

      </div>

    </section>
  );
};

export default Stores;