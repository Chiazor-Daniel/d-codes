"use client";

import { VideoData } from "@/app/data/dummyData";
import VideoCard from "./VideoCard";
import FilterBar from "./FilterBar";
import { motion } from "framer-motion";

interface VideoGridProps {
  videos: VideoData[];
  onVideoClick: (video: VideoData) => void;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function VideoGrid({ videos, onVideoClick }: VideoGridProps) {
  return (
    <div className="w-full mx-auto" style={{ paddingTop: '16px', maxWidth: '900px' }}>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        style={{ gap: '20px' }}
      >
        {videos.slice(0, 3).map((video) => (
          <VideoCard key={video.id} video={video} onClick={onVideoClick} />
        ))}
      </motion.div>
    </div>
  );
}
