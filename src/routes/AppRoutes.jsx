import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Booking from "../pages/Bookig";
import Tracking from "../pages/Tracking";
import Payment from "../pages/Payment";
import Review from "../pages/Review";
import History from "../pages/History";
import Profile from "../pages/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/review" element={<Review />} />
      <Route path="/history" element={<History />} />
      <Route path="/profile" element={<Profile />} />

    </Routes>
  );
}

export default AppRoutes;