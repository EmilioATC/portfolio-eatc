"use client";

/**
 * Description: Infinite horizontal scrolling logo cloud with grayscale-to-color transition on hover.
 * Function: Displays client or technology logos in a smooth, continuous loop with a modern high-contrast aesthetic.
 * Author: Emilio Torres
 */

import SectionContainer from "@/components/ui/section-container";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Fragment } from "react";
import { motion } from "motion/react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type LogoCloud1Props = Extract<
  NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number],
  { _type: "logo-cloud-1" }
>;

export default function LogoCloud1({
  padding,
  colorVariant = "slate",
  title = "Colaborando con los Mejores",
  images,
}: LogoCloud1Props) {
  return (
    <SectionContainer
      color={colorVariant}
      padding={padding}
      className="overflow-hidden"
    >
      {title && (
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold uppercase tracking-[0.3em] text-center mb-12 text-[#89CBD0]"
        >
          {title}
        </motion.h2>
      )}
      
      <div className="flex relative overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-[#1E303D] before:to-transparent before:content-[''] after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-[#1E303D] after:to-transparent after:content-['']">
        <motion.div
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
          animate={{
            x: ["0%", "-50%"],
          }}
          className="flex w-max gap-32 pr-32"
        >
          {[...new Array(2)].map((_, arrayIndex) => (
            <Fragment key={arrayIndex}>
              {images?.map((image, index) => (
                <div
                  key={`${image.asset?._id}-${arrayIndex}-${index}`}
                  className="shrink-0 w-32 h-32 flex items-center justify-center grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer scale-90 hover:scale-110"
                >
                  <Image
                    src={urlFor(image).url()}
                    alt={image.alt || "Logo"}
                    priority={arrayIndex === 0 && index < 3}
                    width={image.asset?.metadata?.dimensions?.width || 120}
                    height={image?.asset?.metadata?.dimensions?.height || 60}
                    className="object-contain"
                  />
                </div>
              ))}
            </Fragment>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
