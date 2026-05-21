"use client";

/**
 * Description: Modern Post Card for blog entries with glassmorphism and animated hover effects.
 * Function: Displays a summary of a blog post with high-contrast text and interactive elements.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface PostCardProps {
  className?: string;
  title: string;
  excerpt: string;
  image: any;
  date?: string;
}

export default function PostCard({
  className,
  title,
  excerpt,
  image,
  date,
}: PostCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "flex w-full flex-col justify-between overflow-hidden transition-all duration-300 group border-2 border-primary/20 rounded-3xl p-6 bg-card/50 backdrop-blur-xl hover:border-primary/50 hover:shadow-[0_0_30px_rgba(var(--primary),0.2)]",
        className,
      )}
    >
      <div className="flex flex-col">
        {image && image.asset?._id && (
          <div className="mb-6 relative h-64 w-full rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={urlFor(image).url()}
              alt={image.alt || ""}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-60" />
            
            {date && (
              <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
                <Calendar className="size-3" />
                {date}
              </div>
            )}
          </div>
        )}
        
        {title && (
          <h3 className="font-bold text-2xl mb-4 text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
            {title}
          </h3>
        )}
        
        {excerpt && (
          <p className="text-muted-foreground text-lg leading-relaxed mb-6 line-clamp-3">
            {excerpt}
          </p>
        )}
      </div>

      <div className="mt-auto flex items-center text-primary font-bold group-hover:translate-x-2 transition-transform">
        Leer más
        <ArrowRight className="ml-2 size-5" />
      </div>
    </motion.div>
  );
}
