import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import { addToCart } from "../../utils/cart";
import { addToWishlist } from "../../utils/wishlist";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      setLoading(true);
      setError("");

      try {
        const ref = doc(db, "products", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setProduct({ id: snap.id, ...snap.data() });
        } else {
          setError("Product not found.");
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <section className="min-h-screen bg-(--primary) dark:bg-(--primary)  flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-yellow-500 border-t-transparent animate-spin"></div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="min-h-screen bg-(--primary) dark:bg-(--primary) px-4 md:px-10 py-20 flex flex-col items-center justify-center text-center gap-6">
        <h1 className="text-4xl font-bold">{error || "Product not available."}</h1>
        <p className="text-gray-400 max-w-xl">
          The product you are looking for may have been removed or is temporarily unavailable.
        </p>
        <Link
          to="/shop"
          className="bg-yellow-500 text-black px-6 py-3 font-semibold hover:opacity-90 duration-300"
        >
          Back to Shop
        </Link>
      </section>
    );
  }

  const currency = product?.currency || "₦";
  const hasDiscount = Number(product.compareAtPrice) > Number(product.price);

  return (
    <section className="min-h-screen pt-30 bg-(--primary) dark:bg-(--primary) px-4 md:px-10 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        <div className="overflow-hidden rounded-3xl bg-[#111111] shadow-lg">
          <img
            src={product.imageURL}
            alt={product.name}
            className="w-full h-[550px] object-cover"
          />
        </div>

        <div className="space-y-8">
          <div>
            <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
              {product.category || "Collection"}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mt-4">{product.name}</h1>
            <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
              {product.description || "Explore this item produced with premium materials and thoughtful design."}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-yellow-500 text-3xl font-bold">
                {currency}{product.price}
              </div>
              {hasDiscount && (
                <div className="text-gray-500 line-through text-sm">
                  {currency}{product.compareAtPrice}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="px-3 py-2 border border-gray-800 rounded">
                Stock: {product.stock ?? 0}
              </span>
              <span className="px-3 py-2 border border-gray-800 rounded">
                SKU: {product.sku || product.id}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                  disabled={product.stock <= 0}
                  onClick={() => {
                    addToCart(product);
                    alert("Added to cart");
                  }}
                  className="w-full mt-3 border py-3 rounded disabled:opacity-50"
                >
                  Add To Cart
                </button>

                <button
                  onClick={() => {
                    addToWishlist(product);
                  }}
                  className="w-full mt-3 border py-3 rounded"
                >
                  Add To Wishlist
                </button>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <h2 className="text-2xl font-bold mb-4">Product Details</h2>
            <div className="grid gap-4 text-gray-400">
              <p>
                <span className=" font-medium">Material: </span>
                {product.material || "Premium fabrics"}
              </p>
              <p>
                <span className=" font-medium">Design: </span>
                {product.design || "Timeless silhouette with modern details."}
              </p>
              <p>
                <span className=" font-medium">Delivery: </span>
                {product.delivery || "Free standard shipping on all orders."}
              </p>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            <Link
              to="/shop"
              className="text-gray-400 hover:text-white transition:"
            >
              ← Continue shopping
            </Link>
            <Link
              to="/sale"
              className="text-gray-400 hover:text-white transition:"
            >
              View sale items
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;