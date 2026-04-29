import { Routes, Route } from "react-router-dom";

import TopNavbar from "./components/TopNavbar";
import ArtNavbar from "./components/ArtNavbar";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";

export default function App() {
  return (
    <>
      <TopNavbar />
      <ArtNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
      </Routes>
    </>
  );
}