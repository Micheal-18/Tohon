import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

const Analytics = () => {
  const [loading, setLoading] = useState(true);

  const [totalOrders, setTotalOrders] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);

        // 📦 PRODUCTS
        const productsSnap = await getDocs(collection(db, "products"));

        // 🧾 ORDERS
        const ordersSnap = await getDocs(collection(db, "orders"));

        const products = productsSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        const orders = ordersSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // TOTALS
        setTotalProducts(products.length);
        setTotalOrders(orders.length);

        // 💰 REVENUE CALCULATION
        const revenue = orders.reduce((sum, order) => {
          return sum + Number(order.total || 0);
        }, 0);

        setTotalRevenue(revenue);

        // 🔥 BEST SELLERS (based on quantity)
        const salesMap = {};

        orders.forEach(order => {
          const pid = order.productId;
          const qty = order.quantity || 1;

          salesMap[pid] = (salesMap[pid] || 0) + qty;
        });

        const ranked = Object.entries(salesMap)
          .map(([productId, qty]) => {
            const product = products.find(p => p.id === productId);

            return {
              productId,
              qty,
              name: product?.name || "Unknown",
              image: product?.imageURL || "",
              price: product?.price || 0
            };
          })
          .sort((a, b) => b.qty - a.qty)
          .slice(0, 5);

        setTopProducts(ranked);
      } catch (err) {
        console.error("Analytics error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading analytics...
      </div>
    );
  }

  return (
    <div data-aos="fade-up" className="p-6 space-y-10">

      <h1 className="text-3xl font-bold">Analytics Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="p-6 border rounded">
          <h2>Total Orders</h2>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>

        <div className="p-6 border rounded">
          <h2>Total Products</h2>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>

        <div className="p-6 border rounded">
          <h2>Total Revenue</h2>
          <p className="text-2xl font-bold">
            ₦{totalRevenue.toLocaleString()}
          </p>
        </div>

      </div>

      {/* TOP PRODUCTS */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Top Selling Products</h2>

        <div className="space-y-4">

          {topProducts.length === 0 && (
            <p>No sales yet</p>
          )}

          {topProducts.map((item, index) => (
            <div
              key={item.productId}
              className="flex items-center gap-4 border p-3 rounded"
            >

              <p className="font-bold">{index + 1}</p>

              {item.image && (
                <img
                  src={item.image}
                  className="w-16 h-16 object-cover rounded"
                />
              )}

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  Sold: {item.qty}
                </p>
              </div>

              <p className="font-bold">
                ₦{item.price}
              </p>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Analytics;