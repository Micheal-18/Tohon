import React, { useEffect } from "react";
import {
  isSignInWithEmailLink,
  signInWithEmailLink
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

import {
  auth,
  db
} from "../../firebase/firebase";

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

          let email =
            localStorage.getItem(
              "emailForSignIn"
            );

          if (!email) {

            email = window.prompt(
              "Enter your email"
            );

          }

          const result =
            await signInWithEmailLink(
              auth,
              email,
              window.location.href
            );

          const user = result.user;

          await setDoc(
            doc(db, "users", user.uid),
            {
              uid: user.uid,
              email: user.email,
              provider: "email",
              verified: true,
              createdAt:
                serverTimestamp(),
            },
            { merge: true }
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

  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center">
      Signing you in...
    </div>
  );
};

export default FinishSignUp;