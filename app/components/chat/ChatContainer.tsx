"use client";

import { ChatMessage } from "@/app/data/dummyData";
import MessageBubble from "./MessageBubble";
import { motion, AnimatePresence } from "framer-motion";
import ProcessingSteps from "./ProcessingSteps";
import { useEffect, useRef } from "react";

interface ChatContainerProps {
  messages: ChatMessage[];
  isSearching: boolean;
  searchProgress: number;
}

export default function ChatContainer({
  messages,
  isSearching,
  searchProgress,
}: ChatContainerProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages or loading steps appear
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isSearching, searchProgress]);

  return (
    <div className="w-full max-w-[800px] mx-auto py-8 text-white">
      <AnimatePresence>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {isSearching && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex justify-start w-full my-6"
          >
            <ProcessingSteps currentStep={searchProgress} />
          </motion.div>
        )}
      </AnimatePresence>
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
