import React, { useEffect, useState } from "react";
import { db } from "../../../firebase/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const snap = await getDocs(collection(db, "products"));

    const data = snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  return (
    <div className="space-y-4">

     <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        Products
      </h1>

        <Link to="/dashboard/products/add" className="bg-black text-white active:scale-90 px-3 py-1 rounded">
         + Add Product
        </Link>
     </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {products.map((p) => (
          <div
            key={p.id}
            className=" rounded-lg p-3  shadow"
          >

           <div className="flex justify-center">
             <img
              src={p.imageURL}
              alt={p.name}
              className="w-100 h-100 object-contain rounded"
            />
           </div>

            <div className="text-left">
                <h2 className="font-bold mt-2">
              {p.name}
            </h2>

            <p className="text-sm text-gray-500">
              {p.category}
            </p>

            <p className="font-semibold">
              {p.currencies}{p.price}
            </p>

            <p className="text-xs text-gray-500">
              Stock: {p.stock}
            </p>
            </div>

            <button
              onClick={() => handleDelete(p.id)}
              className="mt-2 bg-red-500 text-white w-full py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Products;