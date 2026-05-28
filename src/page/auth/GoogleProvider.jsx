import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider, db } from "../../firebase/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa6";

const GoogleProvider = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  // ================= GOOGLE AUTH
  const signInWithGoogle = async () => {

  if (loading) return; // Prevent multiple clicks while loading


    try {

      setLoading(true);

      // ================= GOOGLE POPUP
      const result = await signInWithPopup(
        auth,
        provider
      );

      const user = result.user;

      // ================= SAVE USER
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          provider: "google",
          verified: user.emailVerified,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      console.log("✅ Logged in:", user);

      navigate("/dashboard");

    } catch (error) {

      console.error(
        "Google login error:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <button
      onClick={signInWithGoogle}
      disabled={loading}
      className="
      border
      rounded-full
      p-3
      border-gray-300
      bg-white
      text-black
      flex justify-center
      items-center
      cusror-pointer
      hover:bg-gray-100
      transition
      disabled:opacity-50
      "
    >
      {
        loading
          ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-500"></div>
          : <FaGoogle />
      }
    </button>
  );
};

export default GoogleProvider;