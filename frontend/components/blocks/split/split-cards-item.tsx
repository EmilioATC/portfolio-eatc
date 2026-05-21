"use client";

/**
 * Description: Individual card item for split lists with modern glassmorphism and teal highlights.
 * Function: Displays a summary card with a tagline, title, and body text within a split section.
 * Author: Emilio Torres
 */

import PortableTextRenderer from "@/components/portable-text-renderer";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type Block = NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number];
type SplitRow = Extract<Block, { _type: "split-row" }>;
type SplitCardsList = Extract<
  NonNullable<SplitRow["splitColumns"]>[number],
  { _type: "split-cards-list" }
>;
type SplitCardItem = NonNullable<NonNullable<SplitCardsList["list"]>[number]>;

interface SplitCardsItemProps extends SplitCardItem {
  color?: string;
  index?: number;
}

export default function SplitCardsItem({
  tagLine,
  title,
  body,
  index = 0,
}: SplitCardsItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "flex flex-col items-start border-2 border-primary/20 rounded-3xl px-8 py-8 bg-card/50 backdrop-blur-xl hover:border-primary/50 hover:shadow-2xl transition-all group h-full",
      )}
    >
      {tagLine && (
        <div className="font-bold text-lg lg:text-xl text-primary mb-2 uppercase tracking-widest">
          {tagLine}
        </div>
      )}
      {title && (
        <div className="mb-4 font-bold text-2xl text-foreground group-hover:text-primary transition-colors">
          {title}
        </div>
      )}
      {body && (
        <div className="text-muted-foreground text-lg leading-relaxed font-medium">
          <PortableTextRenderer value={body} />
        </div>
      )}
    </motion.div>
  );
}
