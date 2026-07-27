import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import firebase from "../firebase";

export default function CheckUserAuthentication({
  setUserId,
  setIsUserAuthorizedcheck,
  setCheckingAuthorized,
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      try {
        if (user) {
          setUserId(user.uid);
          setIsUserAuthorizedcheck(true);
        } else {
          setUserId(null);
          setIsUserAuthorizedcheck(false);
          redirectToLogin();
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
      } finally {
        setCheckingAuthorized(false);
      }
    });

    return unsubscribe;
  }, []);

  function redirectToLogin() {
    navigate(`/user/login`);
  }

  return <></>;
}
