import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import RestaurantDetail from "./pages/RestaurantDetail";
import Profile from "./pages/Profile";
import About from "./pages/About";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetch("/data/restaurants.json")
      .then((res) => res.json())
      .then((data) => setRestaurants(data));
  }, []);

  return (
    <Router>
      <Layout restaurants={restaurants}>
        {({ categoryFilter, search }) => (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse categoryFilter={categoryFilter} />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
          </Routes>
        )}
      </Layout>
    </Router>
  );
}
