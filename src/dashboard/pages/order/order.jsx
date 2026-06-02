import React, { useEffect, useState } from "react";
import { db } from "../../../firebase/firebase";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  query
} from "firebase/firestore";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const q = query(
        collection(db, "orders"),
        orderBy("createdAt", "desc")
      );

      const snap = await getDocs(q);

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const ref = doc(db, "orders", id);

      await updateDoc(ref, {
        status
      });

      setOrders(prev =>
        prev.map(order =>
          order.id === id
            ? { ...order, status }
            : order
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this order?"
    );

    if (!confirmDelete) return;

    await deleteDoc(doc(db, "orders", id));

    setOrders(prev =>
      prev.filter(order => order.id !== id)
    );
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.total || 0),
    0
  );

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        Loading orders...
      </div>
    );
  }

  return (
    <section className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Orders
        </h1>

        <div className="text-lg font-semibold">
          Revenue: ₦{totalRevenue.toLocaleString()}
        </div>
      </div>

      {/* EMPTY */}
      {orders.length === 0 && (
        <p className="text-gray-500">
          No orders yet.
        </p>
      )}

      {/* ORDERS */}
      <div className="space-y-6">

        {orders.map(order => (
          <div
            key={order.id}
            className="border p-4 rounded-lg space-y-3"
          >

            {/* CUSTOMER */}
            <div>
              <h2 className="font-bold text-lg">
                {order.customer?.name}
              </h2>

              <p className="text-gray-500 text-sm">
                {order.customer?.phone}
              </p>

              <p className="text-gray-500 text-sm">
                {order.customer?.address}
              </p>
            </div>

            {/* ITEMS */}
            <div className="text-sm space-y-1">
              {order.items?.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₦{(
                      item.price * item.quantity
                    ).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="font-bold">
              Total: ₦{order.total?.toLocaleString()}
            </div>

            {/* STATUS */}
            <div className="flex gap-2 items-center">

              <span className="text-sm">
                Status:
              </span>

              <select
                value={order.status}
                onChange={(e) =>
                  updateStatus(
                    order.id,
                    e.target.value
                  )
                }
                className="border p-1"
              >
                <option value="pending">
                  Pending
                </option>

                <option value="shipped">
                  Shipped
                </option>

                <option value="delivered">
                  Delivered
                </option>
              </select>

            </div>

            {/* ACTIONS */}
            <button
              onClick={() =>
                deleteOrder(order.id)
              }
              className="text-red-500 text-sm"
            >
              Delete Order
            </button>

          </div>
        ))}

      </div>
    </section>
  );
};

export default Orders;