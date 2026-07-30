const dummyBanks = [
  {
    label: "HDFC Bank",
  },
  {
    label: "Kotak Mahindra Bank",
  },
];

const firebaseFirestorePathInfo = {
  userSpaceCollection: "expensoUserSpace",
  allUserInfoCollection: "expensoAllUser",
  transactionInfoCollection: "Information",
  transactionInfoDocuments: [
    "allTransactions",
    "allSplitSpaces",
    "allSplitTransactions",
    "allAccounts",
    "allPendingPayments",
  ],
  allTransactionDocument: "allTransactions",
  allSplitSpaceDocument: "allSplitSpaces",
  allSplitTransactionDocument: "allSplitTransactions",
  allAccountDocument: "allAccounts",
  allPendingPaymentDocument: "allPendingPayments",
};

export { dummyBanks, firebaseFirestorePathInfo };
