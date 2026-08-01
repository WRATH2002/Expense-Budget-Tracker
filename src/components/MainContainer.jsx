import {
  Home02Icon,
  Notification01Icon,
  PlusSignIcon,
  Settings03Icon,
  TransactionHistoryIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Squircle } from "corner-smoothing";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import CheckUserAuthentication from "../auth/CheckUserAuthentication";
import Accounts from "../page/Accounts";
import AddTransaction from "../page/AddTransaction";
import Settings from "../page/Settings";
import Transactions from "../page/Transactions";

export default function MainContainer() {
  // ---- For authentication checking
  const [isUserAuthorized, setIsUserAuthorizedcheck] = useState(false);
  const [checkingAuthorized, setCheckingAuthorized] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  const [allTransactions, setAllTransactions] = useState([]);

  // ---- State variables
  const [categoryTab, setCategoryTab] = useState("Dashboard");
  const [theme, setTheme] = useState(true);
  const [userId, setUserId] = useState("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function redirectToLogin() {
    navigate(`/user/login`);
  }

  function redirectToPath(path) {
    navigate(`/user/welcomeUser/user?ID=${userId}/${path}`);
  }

  console.log("aa", userInfo);

  return (
    <>
      <div className="w-full fixed bottom-0 left-0 h-[100px] bg-linear-to-t from-[#000000] via-[#00000060] to-transparent z-[20]"></div>
      <CheckUserAuthentication
        setIsUserAuthorizedcheck={setIsUserAuthorizedcheck}
        setCheckingAuthorized={setCheckingAuthorized}
        setUserId={setUserId}
        setUserInfo={setUserInfo}
        setAllTransactions={setAllTransactions}
      />
      <div className={"w-full h-[100svh] flex justify-start items-start "}>
        {isUserAuthorized && !checkingAuthorized && (
          <>
            {categoryTab == "AddTransaction" ? (
              <AddTransaction userInfo={userInfo} />
            ) : categoryTab == "Dashboard" ? (
              <Accounts />
            ) : categoryTab == "Transaction" ? (
              <Transactions allTransactions={allTransactions} />
            ) : (
              <Settings userInfo={userInfo} allTransactions={allTransactions} />
            )}
            <Navbar
              setCategoryTab={setCategoryTab}
              categoryTab={categoryTab}
              redirectToPath={redirectToPath}
            />
          </>
        )}
      </div>
    </>
  );
}

const Navbar = ({ setCategoryTab, categoryTab, redirectToPath }) => {
  return (
    <div className="w-[100%] h-[48px] fixed bottom-[15px] left-0  flex justify-center items-start z-[300]">
      <div className="w-auto h-full flex flex-col justify-center items-center z-[300]">
        <div className="w-auto min-h-full z-[301]">
          <Squircle
            cornerRadius={20}
            className={
              " z-[300] h-full text-[12px] w-auto flex justify-center items-center text-[rgb(255,255,255)] p-[6px]"
            }
          >
            <Squircle
              cornerRadius={14}
              className={
                " h-full text-[12px] w-[50px] flex justify-center items-center z-[302] cursor-pointer"
              }
              onClick={() => {
                setCategoryTab("Dashboard");
                redirectToPath("Dashboard");
              }}
            >
              <HugeiconsIcon
                icon={Home02Icon}
                size={22}
                strokeWidth={2}
                className=""
              />
            </Squircle>
            <Squircle
              cornerRadius={14}
              className={
                " h-full text-[12px] w-[50px] flex justify-center items-center mx-[-6px] z-[302] cursor-pointer"
              }
              onClick={() => {
                setCategoryTab("Transaction");
                redirectToPath("Transaction");
              }}
            >
              <HugeiconsIcon
                icon={TransactionHistoryIcon}
                size={22}
                strokeWidth={2}
                className=""
              />
            </Squircle>
            <Squircle
              cornerRadius={14}
              className={
                " h-full text-[12px] w-[50px] flex justify-center items-center z-[302] cursor-pointer"
              }
              onClick={() => {
                setCategoryTab("AddTransaction");
                redirectToPath("AddTransaction");
              }}
            >
              <HugeiconsIcon
                icon={Home02Icon}
                size={22}
                strokeWidth={2}
                className=""
              />
            </Squircle>
            <Squircle
              cornerRadius={14}
              className={
                " h-full text-[12px] w-[50px] flex justify-center items-center mx-[-6px] z-[302] cursor-pointer"
              }
              onClick={() => {
                setCategoryTab("Notification");
                redirectToPath("Notification");
              }}
            >
              <HugeiconsIcon
                icon={Notification01Icon}
                size={22}
                strokeWidth={2}
                className=""
              />
            </Squircle>
            <Squircle
              cornerRadius={14}
              className={
                " h-full text-[12px] w-[50px] flex justify-center items-center z-[302] cursor-pointer"
              }
              onClick={() => {
                setCategoryTab("Setting");
                redirectToPath("Setting");
              }}
            >
              <HugeiconsIcon
                icon={Settings03Icon}
                size={22}
                strokeWidth={2}
                className=""
              />
            </Squircle>
          </Squircle>
        </div>
        <Squircle
          cornerRadius={20}
          className="w-full min-h-full mt-[-48px] z-[300] bg-[#ffffff29] backdrop-blur-[10px] p-[6px]"
        >
          <Squircle
            cornerRadius={14}
            className={
              " h-full text-[9px] text-wrap w-[50px] flex justify-center items-center z-[302] bg-[#0486f7af] drop-shadow-sm " +
              (categoryTab == "Dashboard"
                ? " ml-[0px]"
                : categoryTab == "Transaction"
                  ? " ml-[44px]"
                  : categoryTab == "Home"
                    ? " ml-[88px]"
                    : categoryTab == "Notification"
                      ? " ml-[132px]"
                      : " ml-[176px]")
            }
            style={{
              transition: ".3s",
            }}
          ></Squircle>
        </Squircle>
      </div>
      <Squircle
        cornerRadius={20}
        className="w-[48px] h-[48px] ml-[10px] z-[300] bg-[#ffffff29] backdrop-blur-[10px] p-[6px] flex justify-center items-center"
        onClick={() => {
          setCategoryTab("AddTransaction");
          redirectToPath("AddTransaction");
        }}
      >
        <HugeiconsIcon
          icon={PlusSignIcon}
          size={22}
          strokeWidth={2}
          className=""
        />
      </Squircle>
    </div>
  );
};
