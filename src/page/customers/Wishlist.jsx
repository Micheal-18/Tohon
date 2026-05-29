import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db, auth } from "../../firebase/firebase";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import { onAuthStateChanged } from "firebase/auth";

const Wishlist = () => {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // GET CURRENT USER
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {

        if (currentUser) {
          setUser(currentUser);
          fetchWishlist(currentUser.uid);
        } else {
          setLoading(false);
        }
      }
    );

    return () => unsubscribe();

  }, []);

  // FETCH WISHLIST
  const fetchWishlist = async (uid) => {

    try {

      const snap = await getDocs(
        collection(db, "users", uid, "wishlist")
      );

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setWishlist(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  // REMOVE PRODUCT
  const removeFromWishlist = async (productId) => {

    try {

      await deleteDoc(
        doc(
          db,
          "users",
          user.uid,
          "wishlist",
          productId
        )
      );

      setWishlist(prev =>
        prev.filter(item => item.id !== productId)
      );

    } catch (error) {
      console.error(error);
    }
  };

  // LOADING
  if (loading) {
    return (
      <section className="min-h-screen bg-(--primary) dark:bg-(--primary) flex items-center justify-center">

        <div className="w-12 h-12 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>

      </section>
    );
  }

  // NOT LOGGED IN
  if (!user) {
    return (
      <section className="min-h-screen bg-(--primary) dark:bg-(--primary) flex flex-col items-center justify-center px-4 text-center">

        <h1 className="text-4xl font-bold">
          Sign in required
        </h1>

        <p className="text-gray-400 mt-4">
          Login to access your wishlist.
        </p>

        <Link
          to="/register"
          className="mt-8 bg-yellow-500 text-black px-6 py-3 font-semibold hover:opacity-90 duration-300"
        >
          Continue
        </Link>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-(--primary) dark:bg-(--primary) px-4 md:px-10 py-10">

      {/* HEADER */}
      <div className="mb-10">

        <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
          711 Tohon
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-3">
          Wishlist
        </h1>

        <p className="text-gray-400 mt-4">
          Your saved fashion pieces.
        </p>

      </div>

      {/* EMPTY */}
      {wishlist.length === 0 ? (

        <div className="flex flex-col items-center justify-center py-32 text-center">

          <h2 className="text-3xl font-semibold">
            Your wishlist is empty
          </h2>

          <p className="text-gray-500 mt-4">
            Save products you love and revisit them later.
          </p>

          <Link
            to="/shop"
            className="mt-8 bg-yellow-500 text-black px-6 py-3 font-semibold hover:opacity-90 duration-300"
          >
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {wishlist.map((product) => (

            <div
              key={product.id}
              className="group bg-[#111111] overflow-hidden border border-gray-800 hover:border-yellow-500 duration-300"
            >

              {/* IMAGE */}
              <Link to={`/product/${product.id}`}>

                <div className="overflow-hidden">

                  <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-full h-[400px] object-cover group-hover:scale-105 duration-500"
                  />

                </div>

              </Link>

              {/* CONTENT */}
              <div className="p-4">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h2 className="text-lg font-medium">
                      {product.name}
                    </h2>

                    <p className="text-gray-400 text-sm mt-1">
                      {product.category}
                    </p>

                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() =>
                      removeFromWishlist(product.id)
                    }
                    className="text-red-500 hover:scale-110 duration-300"
                  >
                    <FaTrash />
                  </button>

                </div>

                {/* PRICE */}
                <div className="mt-4 flex items-center justify-between">

                  <p className="text-yellow-500 font-semibold">
                    ₦{product.price}
                  </p>

                  {product.stock > 0 ? (
                    <span className="text-green-500 text-sm">
                      In stock
                    </span>
                  ) : (
                    <span className="text-red-500 text-sm">
                      Out of stock
                    </span>
                  )}

                </div>

                {/* VIEW */}
                <Link
                  to={`/product/${product.id}`}
                  className="block mt-6 border border-yellow-500 text-yellow-500 text-center py-3 hover:bg-yellow-500 hover:text-black duration-300"
                >
                  View Product
                </Link>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
};

export default Wishlist;