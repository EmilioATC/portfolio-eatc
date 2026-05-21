"use client";

/**
 * Description: High-impact Profile Section with side-by-side images and a detailed information card.
 * Function: Displays personal branding, images, contact info, and philosophy with a responsive 2-column layout.
 * Author: Emilio Torres
 */

import { MapPin, Mail, Briefcase, GraduationCap, Award, Phone, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "motion/react";
import { stegaClean } from "@sanity/client/stega";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

type ProfileCardProps = {
  _key: string;
  name?: string;
  role?: string;
  profileImage?: any;
  workspaceImage?: any;
  bio?: string;
  infoItems?: Array<{ _key: string; label: string; value: string; icon: string }>;
  philosophy?: string;
};

export default function ProfileCard({
  name = "Juan Pérez",
  role = "Full Stack Developer",
  profileImage,
  workspaceImage,
  bio,
  infoItems = [],
  philosophy,
}: ProfileCardProps) {
  
  const getIcon = (iconName: string) => {
    switch (stegaClean(iconName)) {
      case "map-pin": return <MapPin className="size-5 text-primary" />;
      case "mail": return <Mail className="size-5 text-primary" />;
      case "briefcase": return <Briefcase className="size-5 text-primary" />;
      case "graduation-cap": return <GraduationCap className="size-5 text-primary" />;
      case "award": return <Award className="size-5 text-primary" />;
      case "phone": return <Phone className="size-5 text-primary" />;
      default: return <Sparkles className="size-5 text-primary" />;
    }
  };

  const hasImages = (profileImage && profileImage.asset?._id) || (workspaceImage && workspaceImage.asset?._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className={hasImages ? "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch" : "max-w-4xl mx-auto"}>
        
        {/* Left Column - Images */}
        {hasImages && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 flex flex-col justify-center"
          >
            {profileImage && profileImage.asset?._id && (
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden border-4 border-primary/20 shadow-2xl relative group">
                <Image
                  src={urlFor(profileImage).url()}
                  alt={profileImage.alt || name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            )}
            {workspaceImage && workspaceImage.asset?._id && (
              <div className="aspect-video rounded-[2.5rem] overflow-hidden border-2 border-primary/10 shadow-xl relative group">
                <Image
                  src={urlFor(workspaceImage).url()}
                  alt={workspaceImage.alt || "Workspace"}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            )}
          </motion.div>
        )}

        {/* Right Column - Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-full flex flex-col"
        >
          <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-xl shadow-[0_0_50px_rgba(var(--primary),0.1)] rounded-[3rem] overflow-hidden h-full flex flex-col">
            <CardHeader className="p-10 pb-6">
              <CardTitle className="text-4xl md:text-5xl font-black text-foreground mb-3">{name}</CardTitle>
              <CardDescription className="text-primary text-xl md:text-2xl font-bold tracking-tight">
                {role}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0 space-y-10 flex-1 flex flex-col">
              {bio && (
                <p className="text-foreground/80 text-xl leading-relaxed font-medium">
                  {bio}
                </p>
              )}

              <Separator className="bg-primary/20" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {infoItems && infoItems.length > 0 && infoItems.map((item) => (
                  <div key={item._key} className="flex items-start gap-4 p-5 rounded-3xl bg-primary/5 hover:bg-primary/10 transition-all group border border-transparent hover:border-primary/30">
                    <div className="mt-1 flex-shrink-0 group-hover:scale-110 transition-transform bg-background p-3 rounded-2xl shadow-sm">
                      {getIcon(item.icon)}
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary/60 mb-1">{item.label}</h4>
                      <p className="text-foreground text-lg font-bold line-clamp-1">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {philosophy && (
                <div className="mt-auto pt-4">
                  <div className="p-8 rounded-[2rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/10">
                    <h3 className="text-2xl font-black text-foreground mb-4 flex items-center gap-3">
                      <Sparkles className="size-7 text-primary" />
                      Mi Filosofía
                    </h3>
                    <p className="text-foreground/80 text-lg leading-relaxed italic font-medium">
                      "{philosophy}"
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
