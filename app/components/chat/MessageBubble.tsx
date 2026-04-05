"use client";

import { ChatMessage } from "@/app/data/dummyData";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        width: '100%',
        marginBottom: '40px',
        justifyContent: isUser ? 'flex-end' : 'flex-start'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '20px',
        maxWidth: '85%',
        flexDirection: isUser ? 'row-reverse' : 'row'
      }}>
        {/* Avatar */}
        <div style={{ flexShrink: 0 }}>
          {isUser ? (
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#2d2e30', border: '1px solid #3d4043', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>
              <User style={{ width: '18px', height: '18px', color: '#c4c7c5' }} strokeWidth={2} />
            </div>
          ) : (
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #1A65D7, #4D90FE)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(26,101,215,0.4)', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(255,255,255,0.3), transparent)', borderRadius: '50%' }} />
              <Bot style={{ width: '20px', height: '20px', color: 'white', zIndex: 1 }} strokeWidth={2} />
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start', maxWidth: '100%' }}>
          
          {isUser ? (
            <div style={{
              padding: '14px 22px',
              backgroundColor: 'rgba(45, 46, 48, 0.4)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '24px',
              borderTopRightRadius: '6px',
              color: '#f8f9fa',
              fontSize: '15px',
              fontWeight: 400,
              lineHeight: '1.6',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
            }}>
              {message.content}
            </div>
          ) : (
            <div style={{
              padding: '6px 0',
              color: '#d2d6d9',
              fontSize: '15px',
              fontWeight: 400,
              lineHeight: '1.7',
              letterSpacing: '0.1px'
            }}>
              {message.content.split("\n").map((line, i, arr) => {
                if (!line.trim()) return null;
                return <p key={i} style={{ margin: 0, marginBottom: i !== arr.length - 1 ? '16px' : '0' }}>{line}</p>;
              })}
            </div>
          )}

        </div>
      </div>
    </motion.div>
  );
}

