"use client";

import { useState, useEffect } from "react";
import { Heart, Share2, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LikeButtonProps {
  slug: string;
  compact?: boolean;
  initialCount?: number;
}

export default function LikeButton({
  slug,
  compact = false,
  initialCount = 0,
}: LikeButtonProps) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(!compact);
  const [particles, setParticles] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const hasLiked = localStorage.getItem(`liked:${slug}`) === "true";
    setLiked(hasLiked);

    if (compact) {
      setLoading(false);
      return;
    }

    fetch(`/api/likes/${slug}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (typeof data?.count === "number") {
          setCount(data.count);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [slug, compact]);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (liked) {
      setLiked(false);
      setCount((prev) => Math.max(0, prev - 1));
      localStorage.removeItem(`liked:${slug}`);
      await fetch(`/api/likes/${slug}`, { method: "DELETE" }).catch(() => null);
    } else {
      setLiked(true);
      setCount((prev) => prev + 1);
      setParticles(true);
      setTimeout(() => setParticles(false), 800);
      localStorage.setItem(`liked:${slug}`, "true");
      await fetch(`/api/likes/${slug}`, { method: "POST" }).catch(() => null);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/blog/${slug}`;

    if (navigator.share) {
      await navigator.share({
        title: document.title,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        {/* Share */}
        <motion.button
          onClick={handleShare}
          whileTap={{ scale: 0.85 }}
          className="flex items-center gap-1 text-sm cursor-pointer"
          aria-label="Share"
        >
          {shared ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Share2 className="w-4 h-4 text-gray-400 hover:text-white transition-colors duration-200" />
          )}
        </motion.button>
        {/* Like */}
        <motion.button
          onClick={handleLike}
          disabled={loading}
          whileTap={{ scale: 0.85 }}
          className="flex items-center gap-1 text-sm disabled:opacity-50 cursor-pointer"
          aria-label={liked ? "Unlike" : "Like"}
        >
          <motion.div
            animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart
              className="w-4 h-4 transition-colors duration-200"
              fill={liked ? "#ec4899" : "transparent"}
              stroke={liked ? "#ec4899" : "#9ca3af"}
            />
          </motion.div>
          <motion.span
            key={count}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gray-400 font-mono"
          >
            {loading ? "—" : count}
          </motion.span>
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      {/* Share */}
      <div className="flex flex-col items-center gap-2">
        <motion.button
          onClick={handleShare}
          whileTap={{ scale: 0.85 }}
          className="flex items-center justify-center w-14 h-14 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-200"
          aria-label="Share this post"
        >
          <AnimatePresence mode="wait">
            {shared ? (
              <motion.div
                key="check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check className="w-6 h-6 text-green-400" />
              </motion.div>
            ) : (
              <motion.div
                key="share"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Share2 className="w-6 h-6 text-gray-400" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        <span className="text-sm text-gray-400 font-mono">
          {shared ? "Copied!" : "Share"}
        </span>
      </div>
      {/* Like */}
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <AnimatePresence>
            {particles && (
              <>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-pink-500"
                    initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: 0,
                      scale: 1,
                      x: Math.cos((i * 60 * Math.PI) / 180) * 30,
                      y: Math.sin((i * 60 * Math.PI) / 180) * 30,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                      top: "50%",
                      left: "50%",
                      translateX: "-50%",
                      translateY: "-50%",
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          <motion.button
            onClick={handleLike}
            disabled={loading}
            whileTap={{ scale: 0.85 }}
            className="relative flex items-center justify-center w-14 h-14 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-200 disabled:opacity-50"
            aria-label={liked ? "Unlike this post" : "Like this post"}
          >
            <motion.div
              animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className="w-6 h-6 transition-colors duration-200"
                fill={liked ? "#ec4899" : "transparent"}
                stroke={liked ? "#ec4899" : "currentColor"}
              />
            </motion.div>
          </motion.button>
        </div>
        <motion.span
          key={count}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-gray-400 font-mono"
        >
          {loading ? "—" : count}
        </motion.span>
      </div>
    </div>
  );
}
