import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(storedCart);
  }, []);

  // Sync cart across tabs and within same tab (custom event)
  useEffect(() => {
    const onStorage = e => {
      if (!e) return;
      if (e.key === "cart") {
        try {
          const newCart = JSON.parse(e.newValue) || [];
          setCart(newCart);
        } catch (err) {
          setCart([]);
        }
      }
    };

    const onCustom = e => {
      if (!e) return;
      setCart(e.detail || []);
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("cartUpdated", onCustom);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cartUpdated", onCustom);
    };
  }, []);

  const updateCart = updatedCart => {
    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
    try {
      window.dispatchEvent(new CustomEvent("cartUpdated", { detail: updatedCart }));
    } catch (e) {
      // ignore non-browser environments
    }
  };

  const increaseQuantity = id => {
    const updatedCart = cart.map(item =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1
          }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQuantity = id => {
    const updatedCart = cart
      .map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1
            }
          : item
      )
      .filter(item => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = id => {
    const updatedCart = cart.filter(
      item => item.id !== id
    );

    updateCart(updatedCart);
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <section className="min-h-screen px-4 md:px-10 py-10 pt-30 bg-(--primary) dark:bg-(--primary)">

      {/* HEADER */}
      <div className="mb-10">

        <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
          711 Tohon
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-2">
          Shopping Cart
        </h1>

      </div>

      {/* EMPTY CART */}
      {cart.length === 0 && (
        <div className="text-center py-20">

          <h2 className="text-3xl font-semibold">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-4">
            Browse our collection and add items.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-yellow-500 text-black px-6 py-3 font-semibold"
          >
            Continue Shopping
          </Link>

        </div>
      )}

      {/* CART ITEMS */}
      {cart.length > 0 && (
        <div className="grid lg:grid-cols-3 gap-10">

          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-6">

            {cart.map(item => (

              <div
                key={item.id}
                className="flex flex-col md:flex-row gap-4 border rounded-lg p-4"
              >

                <img
                  src={item.imageURL}
                  alt={item.name}
                  className="w-full md:w-40 h-40 object-cover rounded"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500">
                    {item.category}
                  </p>

                  <p className="text-yellow-500 font-bold mt-2">
                    {item.currency}
                    {Number(item.price).toLocaleString()}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-3 mt-4">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="w-8 h-8 border rounded"
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="w-8 h-8 border rounded"
                    >
                      +
                    </button>

                  </div>

                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="text-red-500 mt-4"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}
          <div className="border rounded-lg p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">

              <span>Items</span>

              <span>
                {cart.reduce(
                  (sum, item) =>
                    sum + item.quantity,
                  0
                )}
              </span>

            </div>

            <div className="flex justify-between text-xl font-bold border-t pt-4">

              <span>Total</span>

              <span>
                ₦{total.toLocaleString()}
              </span>

            </div>
            
            <Link
              to="/checkout"
              className="w-full mt-6 bg-yellow-500 text-black py-3 font-semibold block text-center"
            >
              Proceed To Checkout
            </Link>

            <Link
              to="/shop"
              className="block text-center mt-4 border py-3"
            >
              Continue Shopping
            </Link>

          </div>

        </div>
      )}

    </section>
  );
};

export default Cart;