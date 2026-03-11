import { useState } from "react";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { OrbitalHero } from "@/components/orbital-hero";
import { ContentSection } from "@/components/content-section";
import { DataSection } from "@/components/data-section";
import { AISection } from "@/components/ai-section";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen font-sans selection:bg-[#D8A48F]/15" style={{ background: "#F4F1ED" }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40">
        <div className="max-w-5xl mx-auto h-14 px-8 flex items-center justify-between">
          <span className="text-[10px] font-light tracking-[0.3em] uppercase" style={{ color: "rgba(60,50,42,0.4)" }}>
            Portfolio
          </span>
          <div className="flex gap-7 text-[10px] font-semibold uppercase" style={{ letterSpacing: "0.5px" }}>
            <button
              onClick={() => setActiveSection("content")}
              className="hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: "#E8924A" }}
            >
              内容
            </button>
            <button
              onClick={() => setActiveSection("data")}
              className="hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: "#4A9DE8" }}
            >
              数据
            </button>
            <button
              onClick={() => setActiveSection("ai")}
              className="hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: "#8B6AE8" }}
            >
              AI
            </button>
          </div>
        </div>
      </nav>

      {/* Orbital Hero */}
      <OrbitalHero onModuleClick={(id) => setActiveSection(id)} />

      {/* Contact footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="max-w-5xl mx-auto px-8 py-4 flex items-center justify-center gap-8">
          <a href="tel:18175598095"
            className="flex items-center gap-1.5 text-[10px] transition-opacity hover:opacity-70"
            style={{ color: "rgba(60,50,42,0.4)" }}>
            <Phone className="w-3 h-3" /><span>18175598095</span>
          </a>
          <a href="mailto:aq134056658@163.com"
            className="flex items-center gap-1.5 text-[10px] transition-opacity hover:opacity-70"
            style={{ color: "rgba(60,50,42,0.4)" }}>
            <Mail className="w-3 h-3" /><span>aq134056658@163.com</span>
          </a>
          <a href="https://angel.ccrate.cc"
            className="flex items-center gap-1.5 text-[10px] transition-opacity hover:opacity-70"
            style={{ color: "rgba(60,50,42,0.4)" }}>
            <ExternalLink className="w-3 h-3" /><span>angel.ccrate.cc</span>
          </a>
        </div>
      </div>

      {/* Section Overlays */}
      <ContentSection visible={activeSection === "content"} onClose={() => setActiveSection(null)} />
      <DataSection visible={activeSection === "data"} onClose={() => setActiveSection(null)} />
      <AISection visible={activeSection === "ai"} onClose={() => setActiveSection(null)} />
    </div>
  );
}
