import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Globe, Smartphone, Workflow, Cpu, Bot, Users, FileText, Sparkles } from "lucide-react";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const projects = [
  {
    title: "AI科技社区生态搭建",
    subtitle: "CSDN · 百模千用生态社区",
    icon: Globe,
    link: "https://devpress.csdn.net/agi",
    description: "从0到1主导AI科技社区生态搭建，明确「行业资讯 + 企业入驻 + 用户互动」垂直生态定位，构建高质量AI开发者交流阵地。",
    achievements: [
      { icon: Users, label: "入驻企业", value: "5家头部科技企业", detail: "阿里魔塔、深信服等" },
      { icon: FileText, label: "内容沉淀", value: "40+篇AI内容", detail: "科普、应用教程等" },
      { icon: Sparkles, label: "用户增长", value: "单月注册80+人", detail: "持续增长中" },
    ],
    tags: ["社区运营", "B2B", "开发者生态", "内容策划"],
  },
  {
    title: "AI小程序开发",
    subtitle: "适心习惯 · 微信小程序",
    icon: Smartphone,
    link: "",
    qrCode: "#小程序://适心习惯/CJUrxAnLQlGIG4b",
    description: "利用Cursor、Qoder、CodeBuddy等vibecoding工具搭建AI小程序，差异化引入AI接口，探索AI在生活方式领域的应用。",
    achievements: [
      { icon: Sparkles, label: "荣誉", value: "入选腾讯AI成长计划", detail: "" },
      { icon: Cpu, label: "技术", value: "AI全栈开发", detail: "Cursor + AI接口" },
      { icon: Bot, label: "方向", value: "AI助力习惯养成", detail: "生活方式 × AI" },
    ],
    tags: ["AI工具", "小程序", "产品开发", "Cursor"],
  },
  {
    title: "AI工作流实践",
    subtitle: "Coze · 自动化运营",
    icon: Workflow,
    link: "",
    description: "利用Coze工作流搭建自动化运营体系，将AI能力融入日常运营流程，提升内容生产与数据分析效率。",
    achievements: [
      { icon: Bot, label: "工具", value: "Coze工作流", detail: "自动化内容生产" },
      { icon: Cpu, label: "能力", value: "Python + SQL", detail: "数据分析自动化" },
      { icon: Sparkles, label: "效果", value: "效率提升显著", detail: "招商周期缩短15%" },
    ],
    tags: ["Coze", "自动化", "Python", "效率工具"],
  },
];

export function AISection({ visible, onClose }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-0 z-50 overflow-y-auto"
          style={{ background: "rgba(244,241,237,0.97)", backdropFilter: "blur(20px)" }}
        >
          <button
            onClick={onClose}
            className="fixed top-6 right-6 z-50 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            style={{ background: "rgba(80,65,55,0.06)", border: "1px solid rgba(80,65,55,0.08)" }}
          >
            <X className="w-3.5 h-3.5" style={{ color: "rgba(80,65,55,0.4)" }} />
          </button>

          <div className="max-w-4xl mx-auto px-8 py-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-14"
            >
              <h2 className="text-2xl font-light tracking-tight mb-2" style={{ color: "#2A2A2A" }}>
                AI Applications
              </h2>
              <p className="text-sm font-light max-w-lg" style={{ color: "rgba(60,50,42,0.6)" }}>
                深度使用AI工具重构运营效率，从社区生态搭建到小程序开发，探索AI在运营场景中的无限可能
              </p>
              <div className="mt-5 h-px" style={{ background: "linear-gradient(to right, rgba(182,166,202,0.3), transparent)" }} />
            </motion.div>

            <div className="space-y-7">
              {projects.map((p, pi) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={pi}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + pi * 0.1, duration: 0.5 }}
                    className="rounded-2xl p-6"
                    style={{
                      background: "white",
                      boxShadow: "0 1px 3px rgba(80,65,55,0.04), 0 6px 20px rgba(80,65,55,0.03)",
                    }}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: "rgba(182,166,202,0.1)" }}
                        >
                          <Icon className="w-4 h-4" style={{ color: "rgba(182,166,202,0.6)" }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium" style={{ color: "#333" }}>{p.title}</h3>
                          <p className="text-xs" style={{ color: "rgba(50,42,36,0.55)" }}>{p.subtitle}</p>
                        </div>
                      </div>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs transition-colors"
                          style={{ color: "rgba(140,125,110,0.3)" }}>
                          <span>访问</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(80,65,55,0.45)" }}>{p.description}</p>

                    {/* Achievement cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
                      {p.achievements.map((a, ai) => {
                        const AIcon = a.icon;
                        return (
                          <div key={ai} className="rounded-xl p-4" style={{ background: "rgba(182,166,202,0.05)" }}>
                            <div className="flex items-center gap-1.5 mb-2">
                              <AIcon className="w-3 h-3" style={{ color: "rgba(182,166,202,0.45)" }} />
                              <span className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(140,125,110,0.35)" }}>{a.label}</span>
                            </div>
                            <div className="text-sm font-medium" style={{ color: "rgba(80,65,55,0.6)" }}>{a.value}</div>
                            {a.detail && <div className="text-xs mt-1" style={{ color: "rgba(140,125,110,0.3)" }}>{a.detail}</div>}
                          </div>
                        );
                      })}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2.5 py-1 rounded-full"
                          style={{ background: "rgba(182,166,202,0.08)", color: "rgba(120,100,160,0.7)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {p.qrCode && (
                      <div className="mt-4 p-3 rounded-lg" style={{ background: "rgba(244,241,237,0.6)" }}>
                        <p className="text-xs" style={{ color: "rgba(50,42,36,0.45)" }}>
                          微信体验：<span className="font-mono" style={{ color: "rgba(80,65,55,0.4)" }}>{p.qrCode}</span>
                        </p>
                        <p className="text-[10px] mt-1" style={{ color: "rgba(50,42,36,0.35)" }}>微信内长按粘贴发送即可体验</p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
