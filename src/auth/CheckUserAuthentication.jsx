import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import firebase, { db } from "../firebase";
import { onSnapshot } from "firebase/firestore";
import { firebaseFirestorePathInfo } from "../utils/constants";

export default function CheckUserAuthentication({
  setUserId,
  setIsUserAuthorizedcheck,
  setCheckingAuthorized,
  setUserInfo,
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function fetchUserDetails() {
    let userInfo = {};
    const user = firebase.auth().currentUser;
    const userRef = db
      .collection(firebaseFirestorePathInfo?.userSpaceCollection)
      .doc(user?.uid);

    onSnapshot(userRef, (snapshot) => {
      userInfo = {
        email: snapshot?.data()?.email,
        name: snapshot?.data()?.name,
        password: snapshot?.data()?.password,
        phoneNumber: snapshot?.data()?.phoneo,
        profileUrl: snapshot?.data()?.photoURL,
        theme: snapshot?.data()?.theme,
        userId: user?.uid,
        username: "",
        monthlyIncome: snapshot?.data()?.monthlyIncome,
        monthlyBudget: snapshot?.data()?.monthlyBudget,
        setMonthlyIncomee: snapshot?.data()?.setMonthlyIncomee,
        categoryWiseBudget: snapshot?.data()?.categoryWiseBudget,
        isPinNeeded: snapshot?.data()?.isPinNeeded,
        pin: snapshot?.data()?.pin,
        accountCreationDate: snapshot?.data()?.accountCreationDate,
      };
      setUserInfo(userInfo);
    });
  }

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      try {
        if (user) {
          setUserId(user.uid);
          setIsUserAuthorizedcheck(true);
          fetchUserDetails();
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
