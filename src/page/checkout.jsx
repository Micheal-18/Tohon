import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;
    return sum + price * qty;
  }, 0);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    return (
      form.name.trim() &&
      form.phone.trim() &&
      form.address.trim()
    );
  };

const handleCheckout = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const response = await fetch(
      "http://localhost:5000/api/payment/initialize",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          amount: total,
          items: cart.map(item => ({
            id: item.id,
            quantity: Number(item.quantity)
          })),
          shippingAddress: form,
        })
      }
    );

    const data = await response.json();

    console.log(data);

    window.location.href =
      data.data.authorization_url;

  } catch (error) {
    console.error(error);
    alert("Payment initialization failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="min-h-screen px-4 md:px-10 py-10">

      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* FORM */}
        <form onSubmit={handleCheckout} className="space-y-4">

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3"
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3"
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3"
            required
           />

          <textarea
            name="address"
            placeholder="Delivery Address"
            value={form.address}
            onChange={handleChange}
            className="w-full border p-3"
            required
          />

          <button
            disabled={loading}
            className="w-full bg-black cursor-pointer text-white py-3 active:scale-95 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>

        </form>

        {/* SUMMARY */}
        <div className="border p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-4">
            Order Summary
          </h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between mb-3"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₦
                {(
                  Number(item.price) * item.quantity
                ).toLocaleString()}
              </span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Checkout;