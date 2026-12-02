"use client";
import { Fragment, useState } from "react";
import { motion } from "motion/react";
import { Clock, Heart } from "lucide-react";
import Link from "next/link";
import BlurFade from "./blur-fade";
import { Skeleton } from "./ui/skeleton";
import LikeButton from "./blog/LikeButton";

interface PostCardProps {
  category: string | string[];
  readTime: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  likes?: number;
}

export const PostCard = ({
  category,
  readTime,
  title,
  slug,
  description,
  date,
  likes = 0,
}: PostCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const categories = Array.isArray(category)
    ? category
    : category
      ? [category]
      : [];

  return (
    <Link href={`/blog/${slug}`} className="block">
      <BlurFade delay={0.04}>
        <motion.div
          className="max-w-4xl"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          <div className="bg-black/40 backdrop-blur-md rounded-xl shadow-lg border border-white/5 p-6 transition-colors duration-300 hover:bg-muted/35 hover:border-foreground">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  {categories?.map((cat, i) => (
                    <Fragment key={i}>
                      <span>{cat}</span>
                      {i < categories.length - 1 && <span key={i + 1}>|</span>}
                    </Fragment>
                  ))}
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{readTime} read</span>
                  </div>
                </div>

                {/* Likes */}
                <LikeButton slug={slug} compact initialCount={likes} />
              </div>

              <h2 className="text-2xl font-semibold">{title}</h2>

              {/* Mobile: always show summary */}
              <p className="block md:hidden text-muted-foreground text-sm leading-relaxed">
                {description}
              </p>

              {/* Desktop: smooth hover expand */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  height: isHovered ? "auto" : 0,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:block overflow-hidden text-muted-foreground text-sm leading-relaxed"
              >
                {description}
              </motion.div>

              <motion.div
                animate={{ marginTop: isHovered ? "12px" : 0 }}
                className="text-sm"
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {date}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </BlurFade>
    </Link>
  );
};

export const BlogPostSkeleton = () => {
  return (
    <BlurFade delay={0.04}>
      <div className="block max-w-2xl">
        <div className="rounded-lg p-6 bg-muted/10 border">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <Skeleton className="h-4 w-16" />
                <span>|</span>
                <Skeleton className="h-4 w-20" />
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <Skeleton className="h-4 w-12" />
                </div>
              </div>
              <div className="flex items-center gap-1 text-pink-400/30">
                <Heart className="w-3 h-3" />
                <Skeleton className="h-4 w-6" />
              </div>
            </div>
            <Skeleton className="h-8 w-full" />
            <div className="opacity-0">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4 mt-1" />
            </div>
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    </BlurFade>
  );
};
