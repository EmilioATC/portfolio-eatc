"use client";

/**
 * Description: Individual info item for split sections with icon/image support and technology tags.
 * Function: Renders a high-impact informational card with glassmorphism and animated hover effects.
 * Author: Emilio Torres
 */

import PortableTextRenderer from "@/components/portable-text-renderer";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type Block = NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number];
type SplitRow = Extract<Block, { _type: "split-row" }>;
type SplitInfoList = Extract<
  NonNullable<SplitRow["splitColumns"]>[number],
  { _type: "split-info-list" }
>;
type SplitInfoItem = NonNullable<SplitInfoList["list"]>[number];

interface SplitInfoItemProps extends SplitInfoItem {
  index?: number;
}

export default function SplitInfoItem({
  image,
  title,
  body,
  tags,
  index = 0,
}: SplitInfoItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "border-2 border-primary/20 rounded-3xl px-8 py-8 bg-card/50 backdrop-blur-xl hover:border-primary/50 hover:shadow-2xl transition-all group",
      )}
    >
      <div className="flex flex-col gap-6 text-foreground">
        <div className="flex items-center gap-4">
          {image && image.asset?._id && (
            <div className="shrink-0 w-14 h-14 bg-secondary rounded-2xl border border-primary/30 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform overflow-hidden">
              <Image
                src={urlFor(image).url()}
                alt={image.alt || "Icon"}
                width={56}
                height={56}
                className="object-contain p-2"
              />
            </div>
          )}
          {title && (
            <div className="text-2xl font-bold leading-tight group-hover:text-primary transition-colors">{title}</div>
          )}
        </div>
        {body && (
          <div className="text-muted-foreground text-lg leading-relaxed font-medium">
            <PortableTextRenderer value={body} />
          </div>
        )}
      </div>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6">
          {tags.map((tag) => (
            <Badge
              key={tag}
              className="bg-primary/10 text-primary border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all font-bold"
            >
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </motion.div>
  );
}
