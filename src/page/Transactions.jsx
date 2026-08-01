import { Toast } from "@heroui/react";
import { SearchFieldInput } from "../heroComponents/SearchFieldInput";
import { TableView } from "../heroComponents/TableView";

export default function Transactions({ allTransactions }) {
  //   function updateBasicInfo(attribute, value, message) {
  //     const user = firebase.auth().currentUser;
  //     console.log(value);
  //     db.collection(firebaseFirestorePathInfo?.userSpaceCollection)
  //       .doc(user?.uid)
  //       .set(
  //         {
  //           [attribute]: value,
  //         },
  //         { merge: true },
  //       )
  //       .then(() => {
  //         toast.success("Operation completed");
  //       })
  //       .catch((error) => {
  //         toast.danger("Something went wrong");
  //       });
  //   }

  console.log("allTransactions", allTransactions);
  return (
    <>
      <Toast.Provider
        className="z-[9999] rounded-lg font-[sm] mb-[70px]"
        placement="bottom"
      />
      <div className="w-full h-[100svh] overflow-y-scroll p-[25px] flex flex-col justify-start items-start font-[sr] pb-[200px] overflow-y-scroll">
        <SearchFieldInput />
        {/* <TableView /> */}
        <div className="w-full flex flex-col justify-start items-start mt-[20px]">
          {allTransactions?.map((data, index) => {
            return (
              <div
                key={index}
                className="w-full h-[50px] bg-[#00000010] rounded-lg flex justify-start items-center gap-3 "
              >
                <div className="flex flex-col justify-start items-start gap-0">
                  <p className="text-[14px] ">{data?.label}</p>
                  <p className="text-[10px] text-[#848484]">
                    {data?.date} | {data?.fromAccount}
                  </p>
                </div>
                <div className="flex-1 flex justify-end items-center">
                  <p
                    className={`text-[14px]  ${
                      data?.type == "income"
                        ? "text-[#00FF00]"
                        : "text-[#FF0000]"
                    }`}
                  >
                    {data?.amount}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
