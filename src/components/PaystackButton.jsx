import React, { useState } from "react";

const PaystackButton = ({ cart, email }) => {
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const payWithPaystack = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/payment/initialize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            amount: total,
            items: cart,
            shippingAddress: {
              country: "Nigeria",
            },
          }),
        }
      );

      const data = await response.json();

      if (!data.status) {
        alert("Payment failed");
        return;
      }

      // Redirect to Paystack checkout page
      window.location.href =
        data.data.authorization_url;

    } catch (error) {
      console.error(error);
      alert("Payment error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={payWithPaystack}
      disabled={loading || cart.length === 0}
      className="w-full bg-black text-white py-3"
    >
      {loading ? "Processing..." : "Pay Now"}
    </button>
  );
};

export default PaystackButton;