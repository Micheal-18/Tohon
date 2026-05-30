import { useEffect, useState } from "react";
import { db } from "../../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

const Revenue = () => {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));

        let total = 0;

        snapshot.docs.forEach((doc) => {
          const data = doc.data();

          // assume each order has a "total" field
          total += Number(data.total || 0);
        });

        setTotalRevenue(total);
        setOrdersCount(snapshot.size);
      } catch (error) {
        console.error("Error fetching revenue:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRevenue();
  }, []);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading revenue...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Revenue Dashboard</h2>

      <div style={{ marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Revenue</h3>
          <p style={{ fontSize: "24px" }}>₦{totalRevenue.toLocaleString()}</p>
        </div>

        <div style={cardStyle}>
          <h3>Total Orders</h3>
          <p style={{ fontSize: "24px" }}>{ordersCount}</p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "8px",
};

export default Revenue;