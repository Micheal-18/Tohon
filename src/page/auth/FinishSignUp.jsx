import React, { useEffect } from "react";

import {
  isSignInWithEmailLink,
  signInWithEmailLink,
} from "firebase/auth";

import { auth } from "../../firebase/firebase";

import { useNavigate } from "react-router-dom";

const FinishSignUp = () => {

  const navigate = useNavigate();

  useEffect(() => {

    const completeSignIn = async () => {

      try {

        if (
          isSignInWithEmailLink(
            auth,
            window.location.href
          )
        ) {

          let email = window.localStorage.getItem(
            "emailForSignIn"
          );

          if (!email) {
            email = window.prompt(
              "Enter your email"
            );
          }

          await signInWithEmailLink(
            auth,
            email,
            window.location.href
          );

          localStorage.removeItem(
            "emailForSignIn"
          );

          navigate("/dashboard");

        }

      } catch (error) {
        console.error(error);
      }
    };

    completeSignIn();

  }, []);

  return (
    <div className="h-screen flex items-center justify-center">
      Signing you in...
    </div>
  );
};

export default FinishSignUp;