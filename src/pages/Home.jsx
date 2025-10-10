import React, { useState } from "react";
import BannerSlider from "../components/Assets/BannerSlider";
import KeyNumbers from "../components/Assets/KeyNumbers";
import Sidebar from "../components/Menu/Sidebar";
import NationalPostsGrid from "../components/Posts/NationalPostsGrid";
import RegionalPostsGrid from "../components/Posts/RegionalPostsGrid";
import { FileText, Globe2 } from "lucide-react";

const SectionTitle = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-2 mb-4 border-b rounded-l-xl border-blue-600/50 pb-2">
    <Icon className="text-blue-600 w-6 h-6" />
    <h2 className="text-2xl font-semibold text-blue-600">{title}</h2>
  </div>
);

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
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3">
          <div className="p-2 md:p-4 lg:p-6">
            <SectionTitle title="Publications Nationales" icon={Globe2} />
            <NationalPostsGrid />
            <div className="h-50 w-full"></div>
            <SectionTitle title="Publications Regionales" icon={Globe2} />
            <RegionalPostsGrid />
          </div>
        </div>
        <div className="p-0 m-0">
          <Sidebar />
        </div>
      </div>
      <div className="h-10 bg-gradient-to-b from-white to-gray-800"></div>
    </div>
  );
}
