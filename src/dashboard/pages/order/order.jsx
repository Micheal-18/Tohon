import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  orderBy,
  query,
  updateDoc,
  doc
} from "firebase/firestore";

import { db } from "../../../firebase/firebase";

const Orders = ({currentUser}) => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {

    try {

      const q = query(
        collection(db, "orders"),
        orderBy("createdAt", "desc")
      );


      const snapshot = await getDocs(q);

      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setOrders(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (
    orderId,
    newStatus
  ) => {

    try {

      await updateDoc(
        doc(db, "orders", orderId),
        {
          status: newStatus
        }
      );

      setOrders(prev =>
        prev.map(order =>
          order.id === orderId
            ? {
                ...order,
                status: newStatus
              }
            : order
        )
      );

    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {

    return (
      <div className="flex justify-center py-20">
        Loading...
      </div>
    );
  }

  return (
    <section>

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Manage customer purchases
        </p>

      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="lg:flex flex-col w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Total
              </th>

              <th className="p-4 text-left">
                Payment
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map(order => (

              <tr
                key={order.id}
                className="border-b"
              >

                <td className="p-4">

                  <h2 className="font-semibold">
                    {order.customerName}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {order.customerEmail}
                  </p>

                </td>

                <td className="p-4">
                  ₦{order.total}
                </td>

                <td className="p-4">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

                    {order.paymentStatus}

                  </span>

                </td>

                <td className="p-4">

                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">

                    {order.status}

                  </span>

                </td>

                <td className="p-4">

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(
                        order.id,
                        e.target.value
                      )
                    }
                    className="border p-2 rounded"
                  >

                    <option>
                      Pending
                    </option>

                    <option>
                      Processing
                    </option>

                    <option>
                      Shipped
                    </option>

                    <option>
                      Delivered
                    </option>

                    <option>
                      Cancelled
                    </option>

                  </select>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default Orders;