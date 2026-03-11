import { motion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import React, { useRef, useState } from "react";

interface ProjectCardProps {
  title: string;
  role: string;
  description: string;
  tags?: string[];
  stats?: string;
  link?: string;
  qrCode?: string;
  qrCodeLabel?: string;
}

export function ProjectCard({ title, role, description, tags, stats, link, qrCode, qrCodeLabel }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="spotlight-card rounded-xl group"
      style={{
        "--mouse-x": `${position.x}px`,
        "--mouse-y": `${position.y}px`,
        "--active": opacity,
      } as React.CSSProperties}
    >
      <Card className="h-full border-none shadow-none bg-transparent overflow-hidden flex flex-col">
        <CardContent className="p-6 flex-1 space-y-3">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="text-lg font-sans font-semibold text-foreground">{title}</h3>
              <p className="text-xs text-primary/70 font-medium uppercase tracking-wider">{role}</p>
            </div>
            {link && (
              <div className="relative">
                <a href={link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors relative z-20">
                  <ExternalLink className="w-4 h-4" />
                </a>
                <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="bg-primary text-primary-foreground text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-lg">
                    点击这里查看项目
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <p className="text-muted-foreground text-sm leading-relaxed font-normal">
            {description}
          </p>

          {qrCode && (
            <div className="pt-4 flex flex-col items-center gap-3">
              {qrCodeLabel && <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">{qrCodeLabel}</p>}
              <div className="bg-white p-2 rounded-xl shadow-sm border border-border/50">
                <img 
                  src={qrCode} 
                  alt="QR Code" 
                  className="w-[150px] aspect-square object-contain rounded-[8px]"
                />
              </div>
            </div>
          )}

          {stats && (
            <div className="p-3 bg-background/50 rounded-lg border border-border/50">
              <p className="text-sm font-medium text-foreground">{stats}</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal text-xs border-primary/20 text-primary bg-background/30 backdrop-blur-sm">
              {tag}
            </Badge>
          ))}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
