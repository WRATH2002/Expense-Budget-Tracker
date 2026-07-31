import {
  getThisMonthRange,
  getPreviousMonthRange,
  getLastFinancialYearRange,
} from "./functions";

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

const typeOfExport = [
  {
    isRange: true,
    title: "This Month",
    getRange: getThisMonthRange,
  },
  {
    isRange: true,
    title: "Previous Month",
    getRange: getPreviousMonthRange,
  },
  {
    isRange: true,
    title: "Last Financial Year",
    getRange: getLastFinancialYearRange,
  },
  {
    isRange: false,
    title: "Custom Date Range",
  },
];

export { dummyBanks, firebaseFirestorePathInfo, typeOfExport };
