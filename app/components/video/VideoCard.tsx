"use client";

import { VideoData } from "@/app/data/dummyData";
import { motion } from "framer-motion";
import { PlayCircle, Sparkles, Clock, Eye } from "lucide-react";

interface VideoCardProps {
  video: VideoData;
  onClick: (video: VideoData) => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(video)}
      className="group flex flex-col bg-[#161718] border border-[#3d4043] overflow-hidden cursor-pointer hover:border-[#5f6368] hover:shadow-2xl hover:shadow-black/50 hover:bg-[#1e1f20] transition-colors"
      style={{ borderRadius: '16px' }}
    >
      {/* Thumbnail Container */}
      <div className="relative w-full overflow-hidden" style={{ height: '150px' }}>
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] z-10">
          <PlayCircle className="text-white/90 drop-shadow-lg" style={{ width: '44px', height: '44px' }} />
        </div>
        
        <div 
          className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-md text-white font-medium z-20 flex items-center border border-white/10 shadow-lg"
          style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '11px', gap: '4px' }}
        >
          <Clock style={{ width: '12px', height: '12px' }} />
          {video.duration}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1" style={{ padding: '14px', gap: '10px' }}>
        {/* Title & Badge Row */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
           <div 
             className="flex items-center text-[#8ab4f8] bg-[#8ab4f8]/10 w-fit font-semibold tracking-wide border border-[#8ab4f8]/20"
             style={{ padding: '4px 8px', borderRadius: '4px', gap: '6px', fontSize: '11px' }}
           >
             <Sparkles style={{ width: '12px', height: '12px' }} />
             <span>{video.relevanceScore}% AI Match</span>
           </div>
           
           <h3 className="text-[#f1f3f4] font-semibold leading-snug line-clamp-2 group-hover:text-[#8ab4f8] transition-colors" style={{ fontSize: '14px' }}>
             {video.title}
           </h3>
        </div>

        {/* Meta Stats */}
        <div className="text-[#9aa0a6] flex items-center font-medium" style={{ fontSize: '11px', gap: '8px' }}>
          <span className="truncate max-w-[120px]">{video.channelTitle}</span>
          <span style={{ width: '4px', height: '4px', borderRadius: '9999px', backgroundColor: '#5f6368' }} />
          <span className="flex items-center" style={{ gap: '4px' }}>
            <Eye style={{ width: '12px', height: '12px' }}/>{video.views}
          </span>
        </div>

        {/* AI Insight Box */}
        <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
          <div 
            className="bg-[#1a1b1c] border border-[#2d2e30] group-hover:border-[#3d4043] transition-colors relative overflow-hidden"
            style={{ padding: '10px 10px 10px 12px', borderRadius: '8px' }}
          >
             <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: 'linear-gradient(to bottom, #8ab4f8, #4d90fe)' }} />
             <p className="text-[#c4c7c5] line-clamp-2 leading-relaxed" style={{ fontSize: '12px', margin: 0 }}>
               {video.aiSummary}
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

