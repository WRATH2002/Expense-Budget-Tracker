import React, { useEffect, useState } from "react";
import { TextInputField } from "../heroComponents/TextInputField";
import { DatePickerInputField } from "../heroComponents/DatePickerInputField";
import { FormFields } from "../heroComponents/FormFields";
import { dummyBanks, firebaseFirestorePathInfo } from "../utils/constants";
import firebase, { db } from "../firebase";
import { onSnapshot } from "firebase/firestore";
// import { CustomRenderFunction } from "../CustomRenderFunction";

export default function AddTransaction({ userInfo }) {
  const [allAccountRelatedInfo, setAllAccountRelatedInfo] = useState({});

  function fetchUserDetails() {
    let allAccountInfo = {};
    const user = firebase.auth().currentUser;
    const accountsRef = db
      .collection(firebaseFirestorePathInfo?.userSpaceCollection)
      .doc(user?.uid)
      .collection(firebaseFirestorePathInfo?.transactionInfoCollection)
      .doc(user?.uid)
      .collection(firebaseFirestorePathInfo?.allAccountDocument)
      .doc(firebaseFirestorePathInfo?.allAccountDocument);

    onSnapshot(accountsRef, (snapshot) => {
      allAccountInfo = {
        accountCategoryList: snapshot?.data()?.accountCategoryList,
        accountInfo: snapshot?.data()?.accountInfo,
        allAccountList: snapshot?.data()?.allAccountList,
        primaryBank: snapshot?.data()?.primaryBank,
        isSetupDone: snapshot?.data()?.isSetupDone,
      };
      setAllAccountRelatedInfo(allAccountInfo);
    });
  }

  useEffect(() => {
    fetchUserDetails();
  }, [userInfo?.userId]);

  console.log(allAccountRelatedInfo);

  return (
    <div className="w-full h-[100svh] overflow-y-scroll p-[25px] flex flex-col justify-start items-start font-[sr] pb-[200px]">
      <div className="w-full flex flex-col justify-start items-start gap-3">
        {/* <DatePickerInputField label={"Date"} />
        <TextInputField label={"Transaction Label"} /> */}
        <FormFields
          bankOption={dummyBanks}
          allAccountRelatedInfo={allAccountRelatedInfo}
        />
      </div>
    </div>
  );
}
