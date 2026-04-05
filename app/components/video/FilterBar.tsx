"use client";

import { filterOptions } from "@/app/data/dummyData";
import { useState } from "react";
import { motion } from "framer-motion";

export default function FilterBar() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="flex items-center gap-3 pb-6 pt-2 overflow-x-auto scrollbar-hide">
      {filterOptions.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`relative px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-200 whitespace-nowrap border ${
              isActive
                ? "text-black border-transparent"
                : "text-[#c4c7c5] bg-[#1a1b1c] border-[#3d4043] hover:bg-[#2d2e30] hover:text-white hover:border-[#5f6368] shadow-sm"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-filter"
                className="absolute inset-0 bg-[#8ab4f8] rounded-full z-0 shadow-[0_0_15px_rgba(138,180,248,0.4)]"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 block" style={{ paddingTop: '1px' }}>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}

