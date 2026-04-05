"use client";

import { VideoData } from "@/app/data/dummyData";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

interface VideoModalProps {
  video: VideoData | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ video, isOpen, onClose }: VideoModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && video && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl bg-[#0d0e0e] border border-[#3d4043] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#3d4043]">
              <h2 className="text-[#e3e3e3] font-medium truncate pr-4">
                {video.title}
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-[#7a7c80] hover:text-white hover:bg-[#2d2e30] rounded-full transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative w-full aspect-video bg-black flex-shrink-0">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0"
              ></iframe>
            </div>

            {/* Video Details */}
            <div className="p-6 overflow-y-auto w-full">
               <div className="flex flex-col gap-4">
                 <div>
                    <h1 className="text-xl font-medium text-white mb-2">{video.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-[#c4c7c5]">
                        <span className="font-medium text-white">{video.channelTitle}</span>
                        <span>•</span>
                        <span>{video.views} views</span>
                        <span>•</span>
                        <span>{video.publishedAt}</span>
                    </div>
                 </div>

                 <div className="bg-[#1e1f20] p-4 rounded-xl border border-[#3d4043]">
                    <h3 className="text-[#8ab4f8] text-sm font-medium mb-2 uppercase tracking-wider">AI Summary</h3>
                    <p className="text-[#e3e3e3] text-sm leading-relaxed">
                        {video.aiSummary}
                    </p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
