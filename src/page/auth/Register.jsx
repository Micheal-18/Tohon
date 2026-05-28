import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { sendSignInLinkToEmail } from "firebase/auth";
import shotback from '../../assets/store2.jpg'
import { auth, db } from "../../firebase/firebase";
import GoogleProvider from "./GoogleProvider";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword(prev => !prev);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
      </div>
    );
  };

  // Handle email input change and validation
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(emailRegex.test(value) ? "" : "Enter valid email");
  };


 const authenticateUser = async () => {
  try {

    const actionCodeSettings = {
      url: "http://localhost:5173/finishSignUp",
      handleCodeInApp: true,
    };

    await sendSignInLinkToEmail(
      auth,
      email,
      actionCodeSettings
    );

    // Save email locally
    window.localStorage.setItem(
      "emailForSignIn",
      email
    );

    setSuccessMessage(
      "Verification link sent to your email."
    );

  } catch (error) {
    console.error(error);
  }
};


  // ================= SUBMIT
  const handleSubmit = e => {
    e.preventDefault();

    if (!email) return;

    if (!emailError) {
      setLoading(true);
      authenticateUser();
    }
  };

  // ================= UI
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        

      {/* ================= LEFT PANEL */}
      <div className="relative hidden md:flex  text-white items-center justify-center p-10">
        <div className='overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <img src={shotback} alt="front" className='w-full h-full object-cover duration-500 absolute top-0 left-0 ' />
        </div>
        <div className="absolute top-0 left-4"><a href="/" className="text-sm text-yellow-500 font-bold mb-6">
          <span className="text-black">711</span>Tohon
        </a></div>
        <div className="absolute max-w-md space-y-4">
          <h1 className="text-4xl text-black font-bold leading-tight">
            Welcome to Our Platform
          </h1>
          <p className="text-gray-700 text-lg">
            Create your account and start your journey with us.
            Secure, fast, and simple onboarding experience.
          </p>
        </div>
      </div>

      {/* ================= RIGHT PANEL */}
      <div className="flex flex-col space-y-4 items-center justify-center bg-gray-50 p-4">
        <p className="text-lg  mb-4 text-left">
          sign up with google
        </p>
        <GoogleProvider />
        
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

          <h1 className="text-xl text-yellow-500 font-bold mb-4 text-left">
            Tohon 
          </h1>

          <h2 className="text-3xl font-semibold mb-8 text-left">
            Enter your email to join us or sign in.
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div>
              
              <input
                type="email"
                placeholder="Email*"
                onChange={handleEmailChange}
                className={`w-full p-3 border rounded-lg outline-none
                ${emailError ? "border-red-500" : "focus:ring-1 focus:ring-gray-400"}`}
                required
              />
              {emailError && (
                <p className="text-sm text-red-500 mt-1">{emailError}</p>
              )}
            </div>

            <p className=" text-sm text-gray-500">
              By continuing, you agree to our{" "}
              <a href="#" className="underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="underline">
                Privacy Policy
              </a>
              .
            </p>

            {/* BUTTON */}
           
             <div className="float-right flex flex-row-reverse flex-1 ">
              <button
              type="submit"
              disabled={loading}
              className="bg-black  w-full flex justify-end items-end text-white px-6 py-3 rounded-lg
              hover:opacity-90 transition cursor-pointer active:scale-90 font-semibold"
            >
              {loading ? "Sending..." : "Continue"}
            </button>
             </div>

            {/* SUCCESS */}
            {/* {successMessage && (
              <div className="bg-green-500 text-white p-2 rounded text-center">
                {successMessage}
              </div>
            )} */}

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
