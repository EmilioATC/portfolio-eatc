"use client";

/**
 * Description: Section Header block with title, tagline, and description.
 * Function: Provides a consistent heading structure for page sections with high contrast and teal accents.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import SectionContainer from "@/components/ui/section-container";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";
import { stegaClean } from "@sanity/client/stega";

type SectionHeaderProps = Extract<
  NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number],
  { _type: "section-header" }
>;

export default function SectionHeader({
  padding,
  colorVariant = "slate",
  sectionWidth = "default",
  stackAlign = "left",
  tagLine,
  title,
  description,
}: SectionHeaderProps) {
  const isNarrow = stegaClean(sectionWidth) === "narrow";
  const alignCenter = stegaClean(stackAlign) === "center";

  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className={cn(
          "relative z-10",
          alignCenter ? "text-center" : "text-left",
          isNarrow ? "max-w-3xl mx-auto" : "max-w-7xl mx-auto"
        )}
      >
        <div className={cn(
          "flex flex-col gap-6",
          alignCenter ? "items-center" : "items-start"
        )}>
          {tagLine && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="bg-primary text-primary-foreground border-0 px-6 py-2 shadow-lg font-bold">
                <Star className="size-4 mr-2" />
                {tagLine}
              </Badge>
            </motion.div>
          )}

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="block text-foreground/40 mb-2">
              {title?.split(" ").slice(0, 2).join(" ")}
            </span>
            <span className="block bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              {title?.split(" ").slice(2).join(" ")}
            </span>
          </h2>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>
      </motion.div>
    </SectionContainer>
  );
}
