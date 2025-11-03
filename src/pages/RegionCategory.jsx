import React, { useState } from "react";
import BannerSlider from "../components/Assets/BannerSlider";
import KeyNumbers from "../components/Assets/KeyNumbers";
import Sidebar from "../components/Menu/Sidebar";
import NationalPostsGrid from "../components/Posts/NationalPostsGrid";
import RegionalPostsGrid from "../components/Posts/RegionalPostsGrid";
import { FileText, Globe2 } from "lucide-react";
import CategoryPostsGrid from "../components/Posts/CategoryPostsGrid";
import RegionGrid from "../components/Posts/RegionGrid";
import { useParams } from "react-router-dom";

export default function RegionCategory() {
  const { slug } = useParams();

  return (
    <div className="w-full min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3">
          <div className="p-2 md:p-4 lg:p-6">
            <RegionGrid slug={slug}/>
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
