import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import {
  collection,
  getDocs
} from "firebase/firestore";
import { Link } from "react-router-dom";

const Shop = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {

      const snap = await getDocs(
        collection(db, "products")
      );

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setProducts(data);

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
    <section className="min-h-screen bg-(--primary) dark:bg-(--primary) pt-30 px-4 md:px-10 py-10">

      {/* HEADER */}
      <div className="mb-10">

        <p className="text-yellow-500 uppercase text-sm tracking-[4px]">
          711 Tohon
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-2">
          Shop Collection
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl">
          Discover timeless fashion pieces crafted for modern expression.
        </p>

      </div>

      {/* FILTER BAR */}
      <div className="flex flex-wrap gap-3 mb-10">

        <button className="border border-gray-700 px-4 py-2 hover:bg-yellow-500 hover:text-black transition">
          All
        </button>

        <button className="border border-gray-700 px-4 py-2 hover:bg-yellow-500 hover:text-black transition">
          Clothing
        </button>

        <button className="border border-gray-700 px-4 py-2 hover:bg-yellow-500 hover:text-black transition">
          Shoes
        </button>

        <button className="border border-gray-700 px-4 py-2 hover:bg-yellow-500 hover:text-black transition">
          Accessories
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin"></div>
        </div>
      )}

      {/* EMPTY */}
      {!loading && products.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No products found.
        </div>
      )}

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group"
          >

            {/* IMAGE */}
            <div className="overflow-hidden bg-[#111111]">

              <img
                src={product.imageURL}
                alt={product.name}
                className="w-full h-[420px] object-cover group-hover:scale-105 duration-500"
              />

            </div>

            {/* INFO */}
            <div className="mt-4 space-y-1">

              <h2 className="font-medium text-lg">
                {product.name}
              </h2>

              <p className="text-gray-400 text-sm">
                {product.category}
              </p>

              <div className="flex items-center justify-between">

                <p className="text-yellow-500 font-semibold">
                  ₦{product.price}
                </p>

                {product.stock <= 0 ? (
                  <span className="text-red-500 text-sm">
                    Out of stock
                  </span>
                ) : (
                  <span className="text-green-500 text-sm">
                    In stock
                  </span>
                )}

              </div>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
};

export default Shop;