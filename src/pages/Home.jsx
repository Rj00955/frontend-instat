import React, { useState } from "react";
import BannerSlider from "../components/Assets/BannerSlider";
import KeyNumbers from "../components/Assets/KeyNumbers";
import Sidebar from "../components/Menu/Sidebar";

export default function Home() {

  return (
    <div className="w-full min-h-screen">
      <BannerSlider />
      <div className="w-full bg-gray-500/10 flex justify-center items-center">
        <div className="text-4xl md:text-7xl lg:text-9xl py-8 md:py-5 text-gray-300/60 font-bold">
          INSTAT
        </div>
        <div className="font-bold text-lg md:text-xl lg:text-2xl text-center flex justify-center items-center text-gray-700  absolute">
            <i>La statistique, un outil de gouvernance au service du développement</i>
        </div>
      </div>
      <KeyNumbers />
      <Sidebar />
    </div>
  );
}
