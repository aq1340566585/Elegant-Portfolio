import { useEffect, useRef, useState } from "react";

interface OrbitalModule {
  id: string;
  labelCn: string;        // 圆圈内部中文名
  tipText: string;         // 上方提示"点击查看XX"
  keywords: string[];      // 下方关键词（4个）
  gradStart: string;
  gradEnd: string;
  glowRgb: string;
  radius: number;
  speed: number;
  size: number;
  type: "content" | "data" | "ai";
}

const modules: OrbitalModule[] = [
  {
    id: "content",
    labelCn: "内容创作",
    tipText: "点击查看创作体系",
    keywords: ["AI写作", "内容策略", "创作者思维", "内容增长"],
    gradStart: "#FFB86C", gradEnd: "#FF8A3D", glowRgb: "255,160,90",
    radius: 170, speed: 0.0003, size: 48, type: "content",
  },
  {
    id: "data",
    labelCn: "数据驱动",
    tipText: "点击查看数据方法",
    keywords: ["用户洞察", "数据分析", "增长策略", "A/B测试"],
    gradStart: "#6CC1FF", gradEnd: "#3B82F6", glowRgb: "100,160,255",
    radius: 260, speed: 0.0002, size: 54, type: "data",
  },
  {
    id: "ai",
    labelCn: "AI应用",
    tipText: "点击查看AI应用",
    keywords: ["AI工具", "AI工作流", "AI Agent", "自动化"],
    gradStart: "#A78BFA", gradEnd: "#7C3AED", glowRgb: "170,140,255",
    radius: 340, speed: 0.00014, size: 44, type: "ai",
  },
];

interface Particle {
  x: number; y: number; baseX: number; baseY: number;
  size: number; alpha: number; vx: number; vy: number;
}

interface BgDot {
  x: number; y: number; size: number; alpha: number; phase: number;
}

interface Props {
  onModuleClick: (id: string) => void;
}

export function OrbitalHero({ onModuleClick }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const hoveredRef = useRef<string | null>(null);
  const [, setHovered] = useState<string | null>(null);
  const anglesRef = useRef(modules.map((_, i) => (i * Math.PI * 2) / 3 - Math.PI / 2));
  const particlesRef = useRef<Particle[]>([]);
  const bgDotsRef = useRef<BgDot[]>([]);
  const animRef = useRef<number>(0);
  const hoverProgressRef = useRef<Record<string, number>>({});
  const isMobileRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
    modules.forEach(m => { hoverProgressRef.current[m.id] = 0; });

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      w = rect.width; h = rect.height;
      cx = w / 2; cy = h / 2;
      scale = Math.min(w, h) / 900;
      isMobileRef.current = w < 768;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      const off = document.createElement("canvas");
      off.width = 400; off.height = 120;
      const oc = off.getContext("2d");
      if (!oc) return;
      const fs = Math.min(62, w * 0.065);
      oc.clearRect(0, 0, 400, 120);
      oc.font = `600 ${fs}px "Noto Sans SC","PingFang SC",sans-serif`;
      oc.textAlign = "center"; oc.textBaseline = "middle";
      oc.fillStyle = "#000"; oc.fillText("黄安琪", 200, 60);
      const id = oc.getImageData(0, 0, 400, 120);
      const ps: Particle[] = [];
      const gap = 2.8;
      for (let py = 0; py < 120; py += gap) {
        for (let px = 0; px < 400; px += gap) {
          const i = (Math.floor(py) * 400 + Math.floor(px)) * 4;
          const a = id.data[i + 3];
          if (a > 40) {
            const wx = cx - 200 + px, wy = cy - 60 + py;
            ps.push({
              x: wx + (Math.random() - 0.5) * 50, y: wy + (Math.random() - 0.5) * 50,
              baseX: wx, baseY: wy,
              size: a > 160 ? 1.8 : (a > 80 ? 1.2 : 0.7),
              alpha: a > 160 ? 0.82 : (a > 80 ? 0.5 : 0.22),
              vx: 0, vy: 0,
            });
          }
        }
      }
      particlesRef.current = ps;
      bgDotsRef.current = Array.from({ length: 40 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        size: Math.random() * 1.8 + 0.4, alpha: Math.random() * 0.05 + 0.01,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    if (document.fonts?.ready) document.fonts.ready.then(resize);
    else setTimeout(resize, 500);
    window.addEventListener("resize", resize);

    // --- Input ---
    const getModAt = (px: number, py: number): string | null => {
      let found: string | null = null;
      const mob = isMobileRef.current;
      modules.forEach((m, i) => {
        let mx: number, my: number, s: number;
        if (mob) {
          mx = cx; my = cy + 80 * scale + i * 100 * scale; s = 38 * scale;
        } else {
          const r = m.radius * scale;
          mx = cx + Math.cos(anglesRef.current[i]) * r;
          my = cy + Math.sin(anglesRef.current[i]) * r;
          s = m.size * scale;
        }
        const dx = px - mx, dy = py - my;
        if (Math.sqrt(dx * dx + dy * dy) < Math.max(s + 25, 30)) found = m.id;
      });
      return found;
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      const f = getModAt(mouseRef.current.x, mouseRef.current.y);
      hoveredRef.current = f; setHovered(f);
      canvas.style.cursor = f ? "pointer" : "default";
    };
    const onClick = (e: MouseEvent | TouchEvent) => {
      let px: number, py: number;
      if ("touches" in e) {
        const r = canvas.getBoundingClientRect();
        const t = e.changedTouches[0];
        px = t.clientX - r.left; py = t.clientY - r.top;
      } else { px = mouseRef.current.x; py = mouseRef.current.y; }
      const f = getModAt(px, py);
      if (f) onModuleClick(f);
    };
    const onTouch = (e: TouchEvent) => {
      const r = canvas.getBoundingClientRect();
      const t = e.touches[0];
      mouseRef.current = { x: t.clientX - r.left, y: t.clientY - r.top };
      const f = getModAt(mouseRef.current.x, mouseRef.current.y);
      hoveredRef.current = f; setHovered(f);
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("touchstart", onTouch, { passive: true });
    canvas.addEventListener("touchend", onClick as any);

    // ============ ANIMATION ============
    const animate = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const mob = isMobileRef.current;

      // BG dots
      bgDotsRef.current.forEach(d => {
        const b = Math.sin(t * 0.0004 + d.phase);
        ctx.fillStyle = `rgba(120,100,80,${d.alpha + b * 0.01})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y + Math.sin(t * 0.00025 + d.phase) * 1.2, d.size + b * 0.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Center pulse
      const pulse = Math.sin(t * 0.001) * 0.3 + 0.7;
      const cR = 40 * scale;
      const cG = ctx.createRadialGradient(cx, cy, 0, cx, cy, cR * 3.5);
      cG.addColorStop(0, `rgba(160,140,120,${0.07 * pulse})`);
      cG.addColorStop(0.4, `rgba(160,140,120,${0.03 * pulse})`);
      cG.addColorStop(1, "transparent");
      ctx.fillStyle = cG; ctx.beginPath(); ctx.arc(cx, cy, cR * 3.5, 0, Math.PI * 2); ctx.fill();

      // Orbit rings (PC)
      if (!mob) {
        modules.forEach(m => {
          const r = m.radius * scale;
          ctx.strokeStyle = `rgba(${m.glowRgb},0.1)`; ctx.lineWidth = 0.8; ctx.setLineDash([]);
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = `rgba(${m.glowRgb},0.06)`; ctx.lineWidth = 0.4;
          ctx.setLineDash([3, 14]); ctx.lineDashOffset = -t * 0.012;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
        });
      }

      // ---- NAME PARTICLES (smooth return, gentle scatter) ----
      const mx = mouseRef.current.x, my = mouseRef.current.y;
      // Breathing: scale 1→1.02, opacity 0.95→1
      const breathScale = 1 + Math.sin(t * 0.00025 * Math.PI * 2 / 4000 * 1000) * 0.008; // ~4s period
      const breathAlpha = 0.95 + Math.sin(t * 0.00025 * Math.PI * 2 / 4000 * 1000) * 0.05;

      particlesRef.current.forEach(p => {
        const dx = mx - p.x, dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Gentle scatter: max 10px push, slow speed
        if (dist < 60 && !mob) {
          const force = (60 - dist) / 60;
          p.vx -= (dx / dist) * force * 0.8;  // gentle
          p.vy -= (dy / dist) * force * 0.8;
        }
        // Smooth ease-out return (not springy)
        p.vx += (p.baseX - p.x) * 0.025;  // slower spring = smoother
        p.vy += (p.baseY - p.y) * 0.025;
        p.vx *= 0.94;  // higher damping = less bounce
        p.vy *= 0.94;

        const breath = Math.sin(t * 0.0004 + p.baseX * 0.004 + p.baseY * 0.003);
        p.x += p.vx + breath * 0.08;
        p.y += p.vy + Math.cos(t * 0.0003 + p.baseX * 0.003) * 0.06;

        ctx.fillStyle = `rgba(35,30,28,${(p.alpha + breath * 0.03) * breathAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * breathScale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtitle
      ctx.fillStyle = "rgba(80,68,58,0.55)";
      ctx.font = `300 ${Math.max(11, 11.5 * scale)}px "Inter",sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("Soft Intelligence  ·  内容 × 数据 × AI", cx, cy + 48 * scale);

      // Energy line to hovered module
      const hovId = hoveredRef.current;
      if (hovId && !mob) {
        const mi = modules.findIndex(m => m.id === hovId);
        if (mi >= 0) {
          const m = modules[mi];
          const r = m.radius * scale;
          const modX = cx + Math.cos(anglesRef.current[mi]) * r;
          const modY = cy + Math.sin(anglesRef.current[mi]) * r;
          const lg = ctx.createLinearGradient(cx, cy, modX, modY);
          lg.addColorStop(0, `rgba(${m.glowRgb},0.06)`);
          lg.addColorStop(0.5, `rgba(${m.glowRgb},${0.18 + Math.sin(t * 0.003) * 0.06})`);
          lg.addColorStop(1, `rgba(${m.glowRgb},0.3)`);
          ctx.strokeStyle = lg; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(modX, modY); ctx.stroke();
          const prog = (t * 0.0008) % 1;
          ctx.fillStyle = `rgba(${m.glowRgb},0.5)`;
          ctx.beginPath(); ctx.arc(cx + (modX - cx) * prog, cy + (modY - cy) * prog, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      // ============ MODULES ============
      modules.forEach((m, i) => {
        let modX: number, modY: number, s: number;
        if (mob) {
          modX = cx; modY = cy + 80 * scale + i * 100 * scale; s = 38 * scale;
        } else {
          anglesRef.current[i] += m.speed;
          const r = m.radius * scale;
          modX = cx + Math.cos(anglesRef.current[i]) * r;
          modY = cy + Math.sin(anglesRef.current[i]) * r;
          s = m.size * scale;
        }

        // Smooth hover progress
        const isH = hoveredRef.current === m.id;
        const target = isH ? 1 : 0;
        const hp = hoverProgressRef.current[m.id] || 0;
        hoverProgressRef.current[m.id] = hp + (target - hp) * 0.08;
        const hp2 = hoverProgressRef.current[m.id];
        const ss = s * (1 + hp2 * 0.12);

        // Outer glow
        const glowR = ss * (1.8 + hp2 * 1.5);
        const gg = ctx.createRadialGradient(modX, modY, ss * 0.3, modX, modY, glowR);
        gg.addColorStop(0, `rgba(${m.glowRgb},${0.08 + hp2 * 0.2})`);
        gg.addColorStop(0.6, `rgba(${m.glowRgb},${0.03 + hp2 * 0.08})`);
        gg.addColorStop(1, "transparent");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(modX, modY, glowR, 0, Math.PI * 2); ctx.fill();

        // Gradient fill
        const fg = ctx.createLinearGradient(modX - ss, modY - ss, modX + ss, modY + ss);
        fg.addColorStop(0, hexRgba(m.gradStart, 0.12 + hp2 * 0.15));
        fg.addColorStop(1, hexRgba(m.gradEnd, 0.08 + hp2 * 0.12));
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(modX, modY, ss, 0, Math.PI * 2); ctx.fill();

        // Border gradient
        const bg = ctx.createLinearGradient(modX - ss, modY - ss, modX + ss, modY + ss);
        bg.addColorStop(0, hexRgba(m.gradStart, 0.35 + hp2 * 0.4));
        bg.addColorStop(1, hexRgba(m.gradEnd, 0.3 + hp2 * 0.4));
        ctx.strokeStyle = bg; ctx.lineWidth = 1 + hp2;
        ctx.beginPath(); ctx.arc(modX, modY, ss, 0, Math.PI * 2); ctx.stroke();

        // Glow edge on hover
        if (hp2 > 0.1) {
          ctx.shadowColor = `rgba(${m.glowRgb},${0.35 * hp2})`;
          ctx.shadowBlur = 18 * hp2;
          ctx.strokeStyle = `rgba(${m.glowRgb},${0.15 * hp2})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath(); ctx.arc(modX, modY, ss + 2, 0, Math.PI * 2); ctx.stroke();
          ctx.shadowColor = "transparent"; ctx.shadowBlur = 0;
        }

        // Inner effects
        if (m.type === "content") drawContent(ctx, modX, modY, ss, t, hp2, m.glowRgb);
        else if (m.type === "data") drawData(ctx, modX, modY, ss, t, hp2, m.glowRgb);
        else drawAI(ctx, modX, modY, ss, t, hp2, m.glowRgb);

        // ============ THREE-LAYER LAYOUT ============
        // Layer spacing
        const tipGap = 40 * scale;    // tip above planet
        const labelGap = 6 * scale;   // label inside/just below planet
        const kwGap = 50 * scale;     // keywords below planet

        // ---- LAYER 1: TIP (above) "点击查看XX" ----
        ctx.font = `400 ${Math.max(9, 10 * scale)}px "Noto Sans SC",sans-serif`;
        const tipY = modY - ss - tipGap;
        const tipText = m.tipText;
        const tipW = ctx.measureText(tipText).width + 24;
        const tipH = 24 * scale;
        // White pill bg
        ctx.fillStyle = `rgba(255,255,255,${0.85 + hp2 * 0.1})`;
        ctx.shadowColor = `rgba(${m.glowRgb},${0.08 + hp2 * 0.1})`;
        ctx.shadowBlur = 8 + hp2 * 6;
        roundRect(ctx, modX - tipW / 2, tipY - tipH / 2, tipW, tipH, 12);
        ctx.fill();
        ctx.shadowColor = "transparent"; ctx.shadowBlur = 0;
        // Pill border
        ctx.strokeStyle = `rgba(${m.glowRgb},${0.2 + hp2 * 0.2})`;
        ctx.lineWidth = 0.5;
        roundRect(ctx, modX - tipW / 2, tipY - tipH / 2, tipW, tipH, 12);
        ctx.stroke();
        // Tip text
        ctx.fillStyle = `rgba(50,42,36,${0.6 + hp2 * 0.25})`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(tipText, modX, tipY);

        // ---- LAYER 2: LABEL (inside circle) "内容创作" ----
        ctx.font = `600 ${Math.max(11, (12 + hp2 * 1) * scale)}px "Noto Sans SC",sans-serif`;
        ctx.fillStyle = `rgba(50,42,36,${0.65 + hp2 * 0.25})`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        drawSpaced(ctx, m.labelCn, modX, modY + labelGap, 1);

        // ---- LAYER 3: KEYWORDS (below) — only on hover ----
        if (hp2 > 0.02) {
          ctx.font = `400 ${Math.max(9, 9.5 * scale)}px "Noto Sans SC",sans-serif`;
          ctx.globalAlpha = hp2;  // fade in/out with hover
          const kwStartY = modY + ss + kwGap;
          const kwColW = 60 * scale;
          const kwRowH = 16 * scale;
          m.keywords.forEach((kw, ki) => {
            const col = ki % 2;
            const row = Math.floor(ki / 2);
            const kx = modX + (col === 0 ? -kwColW * 0.55 : kwColW * 0.55);
            const ky = kwStartY + row * kwRowH;
            const kwW = ctx.measureText(kw).width + 14;
            const kwH = 18 * scale;
            // Small pill bg
            ctx.fillStyle = `rgba(255,255,255,0.88)`;
            ctx.shadowColor = `rgba(${m.glowRgb},0.1)`;
            ctx.shadowBlur = 8;
            roundRect(ctx, kx - kwW / 2, ky - kwH / 2, kwW, kwH, 9);
            ctx.fill();
            ctx.shadowColor = "transparent"; ctx.shadowBlur = 0;
            // Keyword border
            ctx.strokeStyle = `rgba(${m.glowRgb},0.25)`;
            ctx.lineWidth = 0.5;
            roundRect(ctx, kx - kwW / 2, ky - kwH / 2, kwW, kwH, 9);
            ctx.stroke();
            // Keyword text
            ctx.fillStyle = `rgba(50,42,36,0.7)`;
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(kw, kx, ky);
          });
          ctx.globalAlpha = 1;  // reset
        }
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("touchstart", onTouch);
      canvas.removeEventListener("touchend", onClick as any);
      cancelAnimationFrame(animRef.current);
    };
  }, [onModuleClick]);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden" style={{ background: "#F4F1ED" }}>
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] tracking-[0.35em] uppercase font-light" style={{ color: "rgba(80,68,58,0.35)" }}>
          Explore the orbit
        </span>
        <div className="w-px h-5 animate-pulse" style={{ background: "linear-gradient(to bottom, rgba(80,68,58,0.18), transparent)" }} />
      </div>
    </div>
  );
}

// ============ HELPERS ============
function hexRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
function drawSpaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, sp: number) {
  const chars = text.split(""); const ws = chars.map(c => ctx.measureText(c).width);
  let tw = 0; ws.forEach((w, i) => { tw += w + (i < ws.length - 1 ? sp : 0); });
  let cx = x - tw / 2; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  chars.forEach((c, i) => { ctx.fillText(c, cx, y); cx += ws[i] + sp; });
  ctx.textAlign = "center";
}

// ============ INNER EFFECTS ============
function drawContent(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, hp: number, rgb: string) {
  for (let i = 0; i < 4; i++) {
    const ly = y - s * 0.35 + (i / 3) * s * 0.7;
    const wave = Math.sin(t * 0.001 + i * 1.2) * s * 0.18;
    const lw = s * 0.22 + Math.sin(t * 0.0008 + i * 0.8) * s * 0.06;
    ctx.strokeStyle = `rgba(${rgb},${0.15 + hp * 0.2 + Math.sin(t * 0.0012 + i) * 0.05})`;
    ctx.lineWidth = 0.7 + hp * 0.6;
    ctx.beginPath();
    ctx.moveTo(x - lw + wave, ly);
    ctx.quadraticCurveTo(x + wave * 0.3, ly + Math.sin(t * 0.0008 + i) * 4, x + lw + wave, ly);
    ctx.stroke();
  }
}
function drawData(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, hp: number, rgb: string) {
  const ns: { nx: number; ny: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + t * 0.0003;
    const r = s * (0.26 + Math.sin(t * 0.0007 + i * 1.5) * 0.07);
    const nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r;
    ns.push({ nx, ny });
    ctx.fillStyle = `rgba(${rgb},${0.25 + hp * 0.4 + Math.sin(t * 0.0012 + i) * 0.08})`;
    ctx.beginPath(); ctx.arc(nx, ny, 1.5 + hp, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < ns.length; i++) {
    const j = (i + 2) % ns.length;
    ctx.strokeStyle = `rgba(${rgb},${0.06 + hp * 0.12})`;
    ctx.lineWidth = 0.5 + hp * 0.4;
    ctx.beginPath(); ctx.moveTo(ns[i].nx, ns[i].ny); ctx.lineTo(ns[j].nx, ns[j].ny); ctx.stroke();
  }
}
function drawAI(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, hp: number, rgb: string) {
  const ps: { px: number; py: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = s * (0.2 + 0.12 * Math.sin(t * 0.0004 + i * 1.1));
    const px = x + Math.cos(a + t * 0.0002) * r, py = y + Math.sin(a + t * 0.0002) * r;
    ps.push({ px, py });
    ctx.fillStyle = `rgba(${rgb},${0.2 + hp * 0.35 + Math.sin(t * 0.001 + i) * 0.06})`;
    ctx.beginPath(); ctx.arc(px, py, 1.2 + hp * 0.8, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < ps.length; i++) {
    const j = (i + 3) % ps.length;
    ctx.strokeStyle = `rgba(${rgb},${0.04 + hp * 0.08})`;
    ctx.lineWidth = 0.4 + hp * 0.3;
    ctx.beginPath(); ctx.moveTo(ps[i].px, ps[i].py); ctx.lineTo(ps[j].px, ps[j].py); ctx.stroke();
    if (hp > 0.3) {
      const k = (i + 5) % ps.length;
      ctx.beginPath(); ctx.moveTo(ps[i].px, ps[i].py); ctx.lineTo(ps[k].px, ps[k].py); ctx.stroke();
    }
  }
}
