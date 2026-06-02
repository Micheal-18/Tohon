import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../../../firebase/firebase";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const q = query(
        collection(db, "products"),
        orderBy("createdAt", "desc")
      );

      const snap = await getDocs(q);

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async id => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "products", id));

      setProducts(prev =>
        prev.filter(product => product.id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("Failed to delete product");
    }
  };

  const filteredProducts = products.filter(product =>
    product.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-4 md:items-center">

        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <Link
          to="/dashboard/products/add"
          className="bg-black text-white px-4 py-2 rounded active:scale-95 duration-150"
        >
          + Add Product
        </Link>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="shadow rounded-lg p-4">
          <h3 className="text-gray-500">
            Total Products
          </h3>
          <p className="text-2xl font-bold">
            {products.length}
          </p>
        </div>

        <div className="shadow rounded-lg p-4">
          <h3 className="text-gray-500">
            Featured Products
          </h3>
          <p className="text-2xl font-bold">
            {products.filter(p => p.isFeatured).length}
          </p>
        </div>

        <div className="shadow rounded-lg p-4">
          <h3 className="text-gray-500">
            Out Of Stock
          </h3>
          <p className="text-2xl font-bold">
            {products.filter(p => p.stock <= 0).length}
          </p>
        </div>

      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-3"
      />

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* EMPTY */}
      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold">
            No Products Found
          </h2>
        </div>
      )}

      {/* PRODUCTS GRID */}
      {!loading && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredProducts.map(product => (

            <div
              key={product.id}
              className="shadow rounded-lg overflow-hidden"
            >

              {/* IMAGE */}
              <div className="relative">

                <img
                  src={product.imageURL}
                  alt={product.name}
                  className="w-full h-72 object-cover"
                />

                {product.isFeatured && (
                  <span className="absolute top-3 left-3 bg-yellow-500 text-black text-xs px-2 py-1 rounded">
                    Featured
                  </span>
                )}

              </div>

              {/* CONTENT */}
              <div className="p-4">

                <h2 className="font-bold text-lg">
                  {product.name}
                </h2>

                <p className="text-gray-500 text-sm">
                  {product.category}
                </p>

                <p className="mt-2 font-semibold">
                  {product.currency}
                  {Number(product.price).toLocaleString()}
                </p>

                <p className="text-sm mt-2">
                  Stock:
                  <span
                    className={
                      product.stock > 0
                        ? "text-green-600 ml-1"
                        : "text-red-600 ml-1"
                    }
                  >
                    {product.stock}
                  </span>
                </p>

                <div className="flex gap-2 mt-4">

                  <Link
                    to={`/dashboard/products/edit/${product.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      handleDelete(product.id)
                    }
                    className="flex-1 bg-red-500 text-white py-2 rounded"
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default Products;

