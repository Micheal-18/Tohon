import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

// chart state (computed from Firestore)

const COLORS = ["#000000", "#8884d8", "#82ca9d", "#facc15"];

const MainDashboard = ({ currentUser }) => {
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productsSnap = await getDocs(collection(db, "products"));
        const ordersSnap = await getDocs(collection(db, "orders"));

        const products = productsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const orders = ordersSnap.docs.map(d => ({ id: d.id, ...d.data() }));

        setTotalProducts(products.length);
        setTotalOrders(orders.length);

        const tx = orders
          .slice()
          .sort((a,b) => {
            const da = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const dbt = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return dbt - da;
          })
          .map(o => ({
            id: o.id,
            productName: (products.find(p => p.id === o.productId)?.name) || o.productName || 'Product',
            customerName: o.customerName || o.userName || o.userId || 'Customer',
            date: o.createdAt?.seconds ? new Date(o.createdAt.seconds * 1000) : o.createdAt ? new Date(o.createdAt) : null,
            amount: Number(o.total || o.amount || 0),
            status: o.status || 'Processing'
          }));

        setTransactions(tx.slice(0,10));

        const now = new Date();
        const months = [];
        for (let i = 5; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
          months.push(d.toLocaleString('default', { month: 'short' }));
        }

        const revenueMap = {};
        months.forEach(m => (revenueMap[m] = 0));

        let revenueTotal = 0;
        orders.forEach(o => {
          const dt = o.createdAt?.seconds ? new Date(o.createdAt.seconds * 1000) : o.createdAt ? new Date(o.createdAt) : new Date();
          const label = dt.toLocaleString('default', { month: 'short' });
          const amt = Number(o.total || o.amount || 0);
          revenueTotal += amt;
          if (revenueMap[label] !== undefined) revenueMap[label] += amt;
        });

        const revData = months.map(m => ({ name: m, revenue: revenueMap[m] || 0 }));
        setRevenueData(revData);
        setTotalRevenue(revenueTotal);

        const catMap = {};
        orders.forEach(o => {
          const prod = products.find(p => p.id === o.productId);
          const cat = prod?.category || 'Other';
          const qty = Number(o.quantity || 1);
          catMap[cat] = (catMap[cat] || 0) + qty;
        });

        const catArr = Object.entries(catMap).map(([name, value]) => ({ name, value }));
        setCategoryData(catArr.slice(0, 6));

        const salesMap = {};
        orders.forEach(o => {
          const pid = o.productId;
          const qty = Number(o.quantity || 1);
          salesMap[pid] = (salesMap[pid] || 0) + qty;
        });

        const ranked = Object.entries(salesMap)
          .map(([pid, qty]) => {
            const p = products.find(x => x.id === pid) || {};
            return { productId: pid, qty, name: p.name || 'Unknown', image: p.imageURL || '', price: p.price || 0 };
          })
          .sort((a,b)=> b.qty - a.qty)
          .slice(0,5);

        setTopProducts(ranked);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const COLORS = ["#000000", "#8884d8", "#82ca9d", "#facc15", "#f97316", "#ef4444"];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">
          Welcome, <span className="italic font-light">{currentUser?.name?.split(" ")[1]}</span>
        </h1>

        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 rounded-lg bg-gray-100 text-sm outline-none"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'TOTAL REVENUE', value: `₦${totalRevenue.toLocaleString()}` },
          { title: 'TOTAL ORDERS', value: totalOrders },
          { title: 'TOTAL PRODUCTS', value: totalProducts },
          { title: 'AVG. ORDER VALUE', value: totalOrders ? `₦${Math.round(totalRevenue / totalOrders).toLocaleString()}` : '₦0' }
        ].map((card, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow">
            <p className="text-xs text-gray-400">{card.title}</p>
            <h2 className="text-2xl font-bold">{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Line Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Revenue Overview</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Sales by Category</h2>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <ul className="mt-4 space-y-2 text-sm">
            {categoryData.map((item, i) => (
              <li key={i} className="flex justify-between">
                <span>{item.name}</span>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Orders */}
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
<h2 className="font-semibold mb-6">Latest Transactions</h2>

<div className="overflow-x-auto">
  <table className="w-full text-sm">
    
    {/* Header */}
    <thead>
      <tr className="text-gray-400 text-xs uppercase border-b">
        <th className="py-3 text-left">Order</th>
        <th className="text-left">Product</th>
        <th className="text-left">Customer</th>
        <th className="text-left">Date</th>
        <th className="text-left">Amount</th>
        <th className="text-left">Status</th>
      </tr>
    </thead>

    {/* Body */}
    <tbody className="divide-y">
      {transactions.length === 0 ? (
        <tr>
          <td colSpan="6" className="px-6 py-10 text-center text-gray-500">No transactions found.</td>
        </tr>
      ) : (
        transactions.map(tx => (
          <tr key={tx.id} className="hover:bg-gray-50 transition">
            <td className="py-4 text-gray-500">#{tx.id}</td>

            <td className="flex items-center gap-3 py-4">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">🛍️</div>
              <div>
                <p className="font-medium">{tx.productName}</p>
              </div>
            </td>

            <td>{tx.customerName}</td>
            <td className="text-gray-500">{tx.date ? tx.date.toLocaleDateString() : '-'}</td>
            <td className="font-medium">₦{tx.amount.toLocaleString()}</td>

            <td>
              <span className={`px-3 py-1 text-xs rounded-full ${tx.status === 'Delivered' ? 'bg-green-100 text-green-600' : tx.status === 'Processing' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-600'}`}>
                {tx.status}
              </span>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>
      </div>

        {/* Top Products */}
      <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-6">Top Products</h2>

      <ul className="space-y-5">
        {topProducts.length === 0 ? (
          <li className="text-gray-500">No top products yet.</li>
        ) : (
          topProducts.map((p, idx) => (
            <li key={p.productId || idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-sm w-4">{idx + 1}</span>
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">🛍️</div>
                <div>
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-gray-400">Sold · {p.qty}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-medium text-sm">₦{(p.price * p.qty).toLocaleString()}</p>
                <p className="text-xs text-green-500">&nbsp;</p>
              </div>
            </li>
          ))
        )}
      </ul>
      </div>

      </div>

    </div>
  );
};

export default MainDashboard;