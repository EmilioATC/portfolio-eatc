"use client";

/**
 * Description: Image block for split sections with modern styling.
 * Function: Displays a responsive image with rounded corners and a high-impact shadow effect.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { motion } from "motion/react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type Block = NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number];
type SplitRow = Extract<Block, { _type: "split-row" }>;
type SplitImage = Extract<
  NonNullable<SplitRow["splitColumns"]>[number],
  { _type: "split-image" }
>;

export default function SplitImage({ image, noGap }: SplitImage) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={cn(
        "flex flex-col justify-center",
        noGap ? "p-0" : "p-4 md:p-8",
      )}
    >
      {image && image.asset?._id && (
        <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-[2rem] border-2 border-primary/20 shadow-2xl">
          <Image
            src={urlFor(image).url()}
            alt={image.alt || ""}
            placeholder={image?.asset?.metadata?.lqip ? "blur" : undefined}
            blurDataURL={image?.asset?.metadata?.lqip || ""}
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={100}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
        </div>
      )}
    </motion.div>
  );
}
