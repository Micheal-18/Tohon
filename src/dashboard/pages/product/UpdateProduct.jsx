import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../../firebase/firebase";
import {
  doc,
  getDoc,
  updateDoc
} from "firebase/firestore";
import { uploadImage } from "../../../utils/uploadCloudinary";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();
        setForm({
          name: data.name,
          price: data.price,
          category: data.category,
          stock: data.stock,
          description: data.description
        });

        setOldImage(data.imageURL);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE PRODUCT
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      let imageURL = oldImage;

      // If new image selected → upload to Cloudinary
      if (image) {
        imageURL = await uploadImage(image);
      }

      await updateDoc(doc(db, "products", id), {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        imageURL
      });

      alert("Product updated!");

      navigate("/dashboard/products");

    } catch (err) {
      console.error(err);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

      <h1 className="text-xl font-bold mb-4">
        Edit Product
      </h1>

      {/* OLD IMAGE */}
      {oldImage && (
        <img
          src={oldImage}
          className="w-full h-40 object-cover rounded mb-3"
        />
      )}

      {/* NEW IMAGE */}
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
        className="mb-3"
      />

      <form onSubmit={handleUpdate} className="space-y-3">

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="stock"
          value={form.stock}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button
          disabled={loading}
          className="bg-blue-600 text-white p-3 w-full"
        >
          {loading ? "Updating..." : "Update Product"}
        </button>

      </form>
    </div>
  );
};

export default EditProduct;