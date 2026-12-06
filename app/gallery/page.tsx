import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Gallery from "./gallery";

export default function Page() {
  return (
    <div>
      <Navbar />
      <Gallery />
      <Footer />
    </div>
  );
}
