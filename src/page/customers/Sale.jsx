import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

const Sale = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const isSaleProduct = (product) => {
    const hasSaleFlag = product?.sale === true || String(product?.sale).toLowerCase() === "true";
    const hasDiscount = Number(product?.discount) > 0;
    const hasCompareAtPrice =
      Number(product?.compareAtPrice) > 0 && Number(product?.compareAtPrice) > Number(product?.price);

    return hasSaleFlag || hasDiscount || hasCompareAtPrice;
  };

  const fetchSaleProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, "products"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setProducts(data.filter(isSaleProduct));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaleProducts();
  }, []);

  return (
    <section className="min-h-screen pt-20 bg-(--primary) dark:bg-(--primary)">

      {/* HERO */}
      <div className="relative h-[55vh] overflow-hidden flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
          alt="sale banner"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative z-10 text-center px-4">
          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            711 Tohon
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Sale
          </h1>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Discover the best markdowns from our collection. Limited time offers on selected styles.
          </p>
        </div>
      </div>

      {/* HEADER */}
      <div className="px-4 md:px-10 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            Sale Collection
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Up to 70% off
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
        <div className="text-center py-24 px-4">
          <h2 className="text-3xl font-semibold">
            No sale products available
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            We are updating our offers. Check back soon or browse the full collection.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-yellow-500 text-black px-6 py-3 font-semibold hover:opacity-90 duration-300"
          >
            Browse All Products
          </Link>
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
              <div className="overflow-hidden bg-[#111111]">
                <img
                  src={product.imageURL}
                  alt={product.name}
                  className="w-full h-[450px] object-cover group-hover:scale-105 duration-700"
                />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-sm uppercase tracking-[2px]">
                    {product.category}
                  </p>
                  <span className="text-yellow-500 text-xs font-semibold">
                    Sale
                  </span>
                </div>

                <h2 className="text-2xl font-semibold mt-3">
                  {product.name}
                </h2>

                <div className="mt-4 flex items-end gap-3">
                  <p className="text-yellow-500 text-xl font-bold">
                    ₦{product.price}
                  </p>
                  {Number(product?.compareAtPrice) > Number(product?.price) && (
                    <p className="text-gray-500 line-through text-sm">
                      ₦{product.compareAtPrice}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* BOTTOM PROMO */}
      {!loading && products.length > 0 && (
        <div className="border-t border-gray-800 px-4 md:px-10 py-24 text-center">
          <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
            Limited Time
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            Save more on your favorite pieces
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Every season includes premium essentials and standout styles at special prices.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-10 bg-yellow-500 text-black px-8 py-4 font-semibold hover:opacity-90 duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      )}
    </section>
  );
};

export default Sale;
