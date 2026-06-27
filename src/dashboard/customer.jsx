import React, { useEffect, useState } from 'react';
import { db } from '../firebase/firebase';
import { collection, getDocs } from 'firebase/firestore';

const Customer = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      setError('');

      try {
        const usersCollection = collection(db, 'users');
        const snapshot = await getDocs(usersCollection);

        const mappedCustomers = snapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().name || doc.data().displayName || 'Unknown',
          email: doc.data().email || 'No email',
          orders: doc.data().orders || 0,
          status: doc.data().status || 'Active',
          ...doc.data(),
        }));

        setCustomers(mappedCustomers);
      } catch (err) {
        console.error('Failed to fetch customers:', err);
        setError('Unable to load customers. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <section className="min-h-screen bg-white p-6 rounded-lg shadow-sm">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Customers</h1>
        <p className="text-gray-500 mt-2">Live customer records fetched from Firebase.</p>
      </header>

      {loading && (
        <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center text-gray-600">
          Loading customers...
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-gray-50 shadow-sm">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="bg-white border-b">
              <tr>
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map(customer => (
                  <tr key={customer.id} className="border-b bg-white hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{customer.id}</td>
                    <td className="px-6 py-4">{customer.name}</td>
                    <td className="px-6 py-4">{customer.email}</td>
                    <td className="px-6 py-4">{customer.orders}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${customer.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Customer;
