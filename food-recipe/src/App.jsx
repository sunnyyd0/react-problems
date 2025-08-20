import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home.jsx";
import Favourite from "./Pages/Favourite/Favourite.jsx";
import Details from "./Pages/Details/Details.jsx";
import NavBar from "./Component/NavBar/NavBar.jsx";
const App = () => {
  return (
    <>
      <div>
        <div className="min-h-screen p-6 bg-white text-gray-500 text-lg">
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/favourites" element={<Favourite />}></Route>{" "}
            <Route path="/recipe-item/:id" element={<Details />}></Route>
          </Routes>
        </div>
      </div>
    </>
  );
};

export default App;
