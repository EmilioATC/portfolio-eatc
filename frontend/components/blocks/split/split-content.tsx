"use client";

/**
 * Description: High-contrast content block for split sections.
 * Function: Displays text content (title, tagline, body) with a modern aesthetic, supporting sticky positioning and glassmorphism accents.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import PortableTextRenderer from "@/components/portable-text-renderer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { stegaClean } from "@sanity/client/stega";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type Block = NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number];
type SplitRow = Extract<Block, { _type: "split-row" }>;
type SplitContent = Extract<
  NonNullable<SplitRow["splitColumns"]>[number],
  { _type: "split-content" }
>;

interface SplitContentProps extends SplitContent {
  noGap?: boolean;
}

export default function SplitContent({
  sticky,
  padding,
  noGap,
  tagLine,
  title,
  body,
  link,
}: SplitContentProps) {
  const isSticky = stegaClean(sticky);

  return (
    <div
      className={cn(
        !isSticky ? "flex flex-col justify-center" : undefined,
        padding?.top ? "pt-16 xl:pt-20" : undefined,
        padding?.bottom ? "pb-16 xl:pb-20" : undefined,
      )}
    >
      <div
        className={cn(
          "flex flex-col items-start px-4 md:px-0",
          isSticky ? "lg:sticky lg:top-56" : undefined,
          noGap ? "px-10" : undefined,
        )}
      >
        {tagLine && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Badge className="bg-[#0A5F83] text-[#89CBD0] border-[#89CBD0]/30 px-6 py-2 shadow-xl">
              <Sparkles className="size-4 mr-2" />
              {tagLine}
            </Badge>
          </motion.div>
        )}

        {title && (
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-white to-[#89CBD0] bg-clip-text text-transparent">
              {title}
            </span>
          </motion.h2>
        )}

        {body && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-xl leading-relaxed mb-8 max-w-xl"
          >
            <PortableTextRenderer value={body} />
          </motion.div>
        )}

        {link?.href && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button
              className="bg-[#89CBD0] text-[#1E303D] hover:bg-white hover:shadow-[0_0_20px_rgba(137,203,208,0.5)] transition-all duration-300 group px-10 py-7 text-lg font-bold"
              size="lg"
              asChild
            >
              <Link
                href={link.href}
                target={link.target ? "_blank" : undefined}
              >
                {link.title}
                <ArrowRight className="ml-2 size-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
