import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit
} from "firebase/firestore";

import { db } from "../../firebase/firebase";
import { Link } from "react-router-dom";

const NewArrivals = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH NEW PRODUCTS
const fetchProducts = async () => {
  try {
    const q = query(
      collection(db, "products"),
      orderBy("createdAt", "desc")
    );

    const snap = await getDocs(q);

    const data = snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

    const recentProducts = data.filter(product => {
      if (!product.createdAt) return false;

      const createdDate = product.createdAt.toDate();

      return (
        Date.now() - createdDate.getTime() <= THIRTY_DAYS
      );
    });

    setProducts(recentProducts);

  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section data-aos="fade-up" className="w-full pt-20 bg-(--primary) dark:bg-(--primary) ">

      {/* HERO */}
      <div data-aos="zoom-out" className="relative h-[55vh] overflow-hidden flex items-center justify-center">

        <img
          src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
          alt="new arrivals"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        <div className="relative z-10 text-center px-4">

          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            711 Tohon
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            New Arrivals
          </h1>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Discover the newest products added to our store in the last 30 days.
          </p>

        </div>

      </div>

      {/* HEADER */}
      <div className="px-4 md:px-10 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        <div>

          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            Latest Collection
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Just Dropped
          </h2>

        </div>

        <Link
          to="/shop"
          className="border border-yellow-500 text-yellow-500 px-6 py-3 hover:bg-yellow-500 hover:text-black duration-300 w-fit"
        >
          View All Products
        </Link>

      </div>

      {/* LOADING */}
      {loading && (

        <div className="flex justify-center py-20">

          <div className="w-12 h-12 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin"></div>

        </div>

      )}

      {/* EMPTY */}
      {!loading && products.length === 0 && (

        <div className="text-center py-24">

          <h2 className="text-3xl font-semibold">
            No products added in the last 30 days
          </h2>

          <p className="text-gray-500 mt-4">
            New arrivals will appear here automatically.
          </p>

        </div>

      )}

      {/* PRODUCT GRID */}
      {!loading && products.length > 0 && (

        <div className="px-4 md:px-10 pb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group"
            >

              {/* IMAGE */}
              <div className="overflow-hidden bg-[#111111]relative ">

                <img
                  src={product.imageURL}
                  alt={product.name}
                  className="w-full h-[450px] object-cover group-hover:scale-105 duration-700"
                />

                  <span className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-semibold px-2 py-1 rounded">
                    NEW
                  </span>

              </div>

              {/* CONTENT */}
              <div className="mt-5">

                <div className="flex items-center justify-between">

                  <p className="text-gray-400 text-sm uppercase tracking-[2px]">
                    {product.category}
                  </p>

                  {product.stock > 0 ? (
                    <span className="text-green-500 text-xs">
                      In Stock
                    </span>
                  ) : (
                    <span className="text-red-500 text-xs">
                      Out Of Stock
                    </span>
                  )}

                </div>

                <h2 className="text-2xl font-semibold mt-3">
                  {product.name}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Added{" "}
                  {product.createdAt?.toDate().toLocaleDateString()}
                </p>

                <p className="text-yellow-500 text-xl font-bold mt-4">
                  {product.currency}
                  {Number(product.price).toLocaleString()}
                </p>

              </div>

            </Link>

          ))}

        </div>

      )}

      {/* BOTTOM BANNER */}
      <div className="border-t border-gray-800 px-4 md:px-10 py-24 text-center">

        <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
          Stay Updated
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
          New Fashion Drops Every Season
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Be the first to discover the newest styles,
          exclusive releases, and curated collections.
        </p>

        <Link
          to="/shop"
          className="inline-block mt-10 bg-yellow-500 text-black px-8 py-4 font-semibold hover:opacity-90 duration-300"
        >
          Shop Collection
        </Link>

      </div>

    </section>
  );
};

export default NewArrivals;