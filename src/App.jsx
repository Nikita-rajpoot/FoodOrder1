import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar, NavigationBar } from "./components/navbar.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <NavigationBar />
      <Outlet />
    </>
  );
}

export default App;
