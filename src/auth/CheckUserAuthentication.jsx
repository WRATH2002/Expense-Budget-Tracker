import { onSnapshot } from "firebase/firestore";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import firebase, { db } from "../firebase";
import { firebaseFirestorePathInfo } from "../utils/constants";

export default function CheckUserAuthentication({
  setUserId,
  setIsUserAuthorizedcheck,
  setCheckingAuthorized,
  setUserInfo,
  setAllTransactions,
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function fetchUserDetails() {
    let userInfo = {};
    const user = firebase.auth().currentUser;
    const userRef = db
      .collection(firebaseFirestorePathInfo?.userSpaceCollection)
      .doc(user?.uid);

    const allTransactionRef = db
      .collection(firebaseFirestorePathInfo?.userSpaceCollection)
      .doc(user?.uid)
      .collection(firebaseFirestorePathInfo?.transactionInfoCollection)
      .doc(user?.uid)
      .collection(firebaseFirestorePathInfo?.allTransactionDocument)
      .doc(firebaseFirestorePathInfo?.allTransactionDocument);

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

    onSnapshot(allTransactionRef, (snapshot) => {
      console.log(
        "S",
        snapshot?.data()?.firebaseFirestorePathInfo?.allTransactionDocument,
      );
      setAllTransactions(
        snapshot?.data()[firebaseFirestorePathInfo?.allTransactionDocument],
      );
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
