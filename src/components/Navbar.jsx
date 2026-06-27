import React, { useEffect, useState } from "react";
import { FaHeart, FaMinus, FaPlus } from "react-icons/fa6";
import { RiSearch2Line, RiShoppingBag2Line } from "react-icons/ri";
import Navlink from "./Navlink";
import { FiMenu, FiX } from "react-icons/fi";
import dropdownImage from "../assets/shot.jpeg";
import Darkmode from "./Darkmode";

const Navbar = ({ currentUser, loading }) => {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  


  // Nested menus
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

    setWishlist(savedWishlist);
    setCart(savedCart);
  }, []);

  // Update cart/wishlist in real-time across tabs and same-tab events
  useEffect(() => {
    const onStorage = e => {
      if (!e) return;
      if (e.key === "cart") {
        try {
          setCart(JSON.parse(e.newValue) || []);
        } catch (_) {
          setCart([]);
        }
      }
      if (e.key === "wishlist") {
        try {
          setWishlist(JSON.parse(e.newValue) || []);
        } catch (_) {
          setWishlist([]);
        }
      }
    };

    const onCartUpdated = e => {
      setCart(e.detail || []);
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("cartUpdated", onCartUpdated);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cartUpdated", onCartUpdated);
    };
  }, []);



  return (
    <div className="fixed w-full z-50  ">
      {/* Top Banner */}
      <Navlink/>

      {/* MAIN NAV */}
      <div className="relative w-full shadow-sm">
        <div className=" lg:px-6 px-4 py-2 lg:py-4 flex items-center justify-between bg-(--primary) dark:bg-(--primary) text-(--secondary) dark:text-(--secondary)">

          {/* MOBILE ICON */}
          <button
            onClick={() => setOpen(!open)}
            className="relative w-10 h-10 lg:hidden flex items-center justify-center text-xl cursor-pointer"
          >
            <FiMenu
              className={`absolute transition-all duration-500 ${
                open ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
            />
            <FiX
              className={`absolute transition-all duration-500 ${
                open ? "opacity-100 scale-100" : "opacity-0 scale-0"
              }`}
            />
          </button>

          {/* MOBILE DROPDOWN */}
          <div
            className={`lg:hidden absolute top-[58px] left-0 w-full  shadow-md transition-all  overflow-y-auto max-h-[80vh] bg-(--primary) dark:bg-(--primary) duration-500
              ${
                open
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-5 pointer-events-none"
              }
            `}
          >
            <div className="flex flex-col p-4 gap-4 font-bold">

              {/* SHOP */}
              <div onClick={() => setShopOpen(!shopOpen)} className="flex justify-between">
                <a  href="/" className="hover:underline">Shop</a>
                <button >
                  {shopOpen ? <FaMinus /> : <FaPlus />}
                </button>
              </div>

              {/* SHOP DROPDOWN */}
              {shopOpen && (
                <div className="ml-4 mt-3 flex flex-col gap-4 text-gray-700 dark:text-gray-500 font-semibold">

                  {/* CATEGORIES */}
                  <div onClick={() => setCategoriesOpen(!categoriesOpen)} className="flex justify-between">
                    <span className="hover:underline cursor-pointer">Categories</span>
                    <button >
                      {categoriesOpen ? <FaMinus /> : <FaPlus />}
                    </button>
                  </div>

                  {/* CATEGORIES LIST */}
                  {categoriesOpen && (
                    <div className="pl-4 border-l-2 border-gray-300 flex flex-col gap-2 text-gray-600 dark:text-gray-400">
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Bags</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Clothing</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Leather Goods</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Accessories</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Gifts</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Shoes</a>
                      <a href="/" className="hover:bg-gray-200 p-2 rounded">Shop All</a>
                    </div>
                  )}

                  {/* FEATURES */}
                  <div onClick={() => setFeaturesOpen(!featuresOpen)} className="flex justify-between">
                    <span className="hover:underline cursor-pointer">Featured</span>
                    <button >
                      {featuresOpen ? <FaMinus /> : <FaPlus />}
                    </button>
                  </div>

                  {featuresOpen && (
                    <div className="pl-4 border-l-2 flex flex-col gap-2 text-gray-600 dark:text-gray-400">
                      <a href="/new-arrivals" className="hover:bg-gray-200 p-2 rounded">New Arrivals</a>
                      <a href="/best-sellers" className="hover:bg-gray-200 p-2 rounded">Best Sellers</a>
                      <a href="/gifts-under-100k" className="hover:bg-gray-200 p-2 rounded">Gifts Under ₦100k</a>
                      <a href="/sale" className="hover:bg-gray-200 p-2 rounded">Sale</a>
                    </div>
                  )}

                  {/* COLLECTIONS */}
                  <div className="flex justify-between">
                    <span className="hover:underline cursor-pointer">Collections</span>
                    <button onClick={() => setCollectionsOpen(!collectionsOpen)}>
                      {collectionsOpen ? <FaMinus /> : <FaPlus />}
                    </button>
                  </div>

                  {collectionsOpen && (
                    <div className="pl-4 border-l-2 flex flex-col gap-2 text-gray-600 dark:text-gray-400">
                      <a href="/events" className="hover:bg-gray-200 p-2 rounded">Events</a>
                      <a href="/office-looks" className="hover:bg-gray-200 p-2 rounded">Office Looks</a>
                      <a href="/selection" className="hover:bg-gray-200 p-2 rounded">Selection</a>
                      <a href="/online-exclusive" className="hover:bg-gray-200 p-2 rounded">Online Exclusive</a>
                      <a href="/knitwear" className="hover:bg-gray-200 p-2 rounded">Knitwear</a>
                    </div>
                  )}

                </div>
              )}

              {/* OTHER MENU ITEMS */}
              {["New Arrivals ", "Sale", "Journal", "User"].map((item) => (
                <div key={item} className="flex justify-between">
                  <a href={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:underline">
                    {item}
                  </a>
                  <FaPlus />
                </div>
              ))}

            </div>
          </div>

          {/* LEFT SIDE LOGO + DESKTOP LINKS */}
          <div className="flex items-center gap-6">
            <a href="/" className="lg:text-2xl text-xl font-bold tracking-wide font-sans">
              711<span className="text-yellow-500">Tohon</span>.
            </a>

            {/* DESKTOP LINKS */}
            <div className="lg:flex hidden gap-4 text-sm font-semibold ">
              <div className=" group cursor-pointer">
                <a href="/shop" className="hover:underline backdrop-blur-2xl">Shop</a>

                {/* MEGA MENU */}
                
                <div className="absolute left-0 hidden group-hover:block bg-(--primary) dark:bg-(--primary) shadow-lg w-full px-10 py-8">
                  <div className="flex justify-between w-full">

                    {/* THREE COLUMNS */}
                    <div className="grid grid-cols-3 gap-10 text-(--dropdownh1) dark:text-(--dropdownh1) font-semibold text-md ml-8 mt-4">
                      <div className="flex flex-col space-y-4">
                        <h1 className="text-gray-500 dark:text-gray-400 mb-3">Categories</h1>
                        <a className="hover:underline" href="/bags">Bags</a>
                        <a className="hover:underline" href="/clothing">Clothing</a>
                        <a className="hover:underline" href="/leather-goods">Leather Goods</a>
                        <a className="hover:underline" href="/accessories">Accessories</a>
                        <a className="hover:underline" href="/gifts">Gifts</a>
                        <a className="hover:underline" href="/shoes">Shoes</a>
                        <a className="hover:underline" href="/shop-all">Shop All</a>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <h1 className="text-gray-500 dark:text-gray-400 mb-3">Featured</h1>
                        <a className="hover:underline" href="/new-arrivals">New Arrivals</a>
                        <a className="hover:underline" href="/best-sellers">Best Sellers</a>
                        <a className="hover:underline" href="/gifts-under-100k">Gifts Under ₦100k</a>
                        <a className="hover:underline" href="/sale">Sale</a>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <h1 className="text-gray-500 dark:text-gray-400 mb-3">Collections</h1>
                        <a className="hover:underline" href="/party-events">Party & Events</a>
                        <a className="hover:underline" href="/office-looks">Office Looks</a>
                        <a className="hover:underline" href="/online-exclusive">Online Exclusive</a>
                        <a className="hover:underline" href="/knitwear">Knitwear</a>
                        <a className="hover:underline" href="/basics">Basics</a>
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div className="overflow-hidden rounded-lg">
                      <img
                        src={dropdownImage}
                        alt="dropdown"
                        className="w-[280px] h-[300px] object-cover"
                      />
                    </div>

                  </div>
                </div>
              </div>

              <a href="/new-arrivals" className="hover:underline">New Arrivals</a>
              <a href="/sale" className="hover:underline">Sale</a>
              <a href="/journal" className="hover:underline">Journal</a>
            </div>
          </div>

          {/* RIGHT SIDE ICONS */}
          <div className="flex items-center gap-4 font-semibold text-sm">
            <Darkmode />
            <button onClick={() => setSearchOpen(!searchOpen)}><RiSearch2Line className="cursor-pointer" /></button>
            {searchOpen && (
              <div className=" absolute bg-(--primary) dark:bg-(--primary) text-(--dropdownh1) dark:text-(--dropdownh1)  left-0 w-full block top-14 shadow-lg mx-auto p-6  ">
                <div className="flex items-center gap-4  rounded-full px-4 py-2 mx-auto">
                  <RiSearch2Line size={20}/>
                <input type="text" placeholder="Search..." className="w-full   font-semibold tracking-wide   bg-transparent outline-none" />
                <FiX size={20} onClick={() => setSearchOpen(false)}/>
                </div>
              </div>
            )}
            <a className="lg:flex hidden hover:underline" href="/stores">Stores</a>

            <a href="/wishlist" className="flex items-center gap-1 cursor-pointer">
              <FaHeart /> {wishlist.length}
            </a>

            <a href="/cart" className="flex items-center gap-1 cursor-pointer">
              <RiShoppingBag2Line /> {cart.length}
            </a>

            {currentUser ? (
              <a href="/dashboard" className="hover:underline">
                <span className="capitalize">{currentUser.name?.slice(0, 2) || 'User'}</span>
              </a>
            ) : (
              <a className="lg:flex hidden hover:underline" href="/register">
                Sign In
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
