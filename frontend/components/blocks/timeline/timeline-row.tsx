"use client";

/**
 * Description: Container row for multiple timeline items (experience or education).
 * Function: Wraps the timeline items, adds a section header and orchestrates the layout.
 * Author: Emilio Torres
 */

import type { ComponentProps } from "react";
import SectionContainer from "@/components/ui/section-container";
import Timeline1 from "@/components/blocks/timeline/timeline-1";
import { Briefcase, GraduationCap, Star } from "lucide-react";
import { motion } from "motion/react";
import { stegaClean } from "@sanity/client/stega";

type TimelineRowProps = {
  _key: string;
  title?: string;
  icon?: string;
  padding?: any;
  colorVariant?: ComponentProps<typeof SectionContainer>["color"];
  timelines?: Array<any>;
};

export default function TimelineRow({
  title = "Trayectoria Profesional",
  icon = "briefcase",
  padding,
  colorVariant,
  timelines = [],
}: TimelineRowProps) {
  
  const getIcon = (iconName: string) => {
    switch (stegaClean(iconName)) {
      case "briefcase": return <Briefcase className="size-8" />;
      case "graduation-cap": return <GraduationCap className="size-8" />;
      default: return <Star className="size-8" />;
    }
  };

  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-20 max-w-5xl mx-auto px-4"
      >
        <h3 className="text-4xl md:text-5xl font-bold mb-12 text-foreground flex items-center gap-4">
          <span className="p-3 bg-secondary rounded-2xl border border-primary/30 shadow-xl text-secondary-foreground">
            {getIcon(icon)}
          </span>
          <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            {title}
          </span>
        </h3>
        <div className="space-y-8">
          {timelines && timelines.length > 0 && timelines.map((timeline, index) => (
            <Timeline1
              key={timeline._key || index}
              {...timeline}
              index={index}
              isLast={index === timelines.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  );
}
