import "./App.css";
import { useEffect, useRef, useState } from "react";

// --------------- Firebase related imports
import { db } from "./firebase";
import {
  arrayRemove,
  arrayUnion,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import firebase from "./firebase";

// --------------- React Router DOM related imports
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useNavigate, useParams } from "react-router-dom";
import Signup from "./auth/Signup";
import Login from "./auth/Login";
import LandingPage from "./components/LandingPage";
import MainContainer from "./components/MainContainer";

// --------------- Components related imports

function App() {
  const [theme, setTheme] = useState(false); // ----> true => dark ; false => light

  return (
    <div
      className="w-full h-[100svh] overflow-y-scroll bg-[#060607] flex justify-start items-start"
      style={{}}
    >
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/user/login" element={<Login />} />
          <Route path="/user/signup" element={<Signup />} />
          {/* <Route path="/experiments" element={<LiquidGlassButton />} /> */}
          <Route
            path="/user/welcomeUser/user"
            element={<MainContainer theme={theme} />}
          />
          {/* <Route path="*" element={<LinkError />} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
