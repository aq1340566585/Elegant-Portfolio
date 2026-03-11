import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Users, Eye, Heart, FileText } from "lucide-react";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const platforms = [
  {
    name: "抖音",
    account: "慢慢Anki",
    avatar: "🎬",
    themeColor: "rgba(216,164,143,0.12)",
    borderColor: "rgba(216,164,143,0.2)",
    accentColor: "rgba(216,164,143,0.7)",
    stats: [
      { label: "粉丝", value: "3.6w", icon: Users },
      { label: "获赞", value: "46.5w", icon: Heart },
      { label: "作品", value: "220", icon: FileText },
    ],
    link: "https://www.douyin.com/user/MS4wLjABAAAA",
    highlights: [
      { title: "油皮护肤合集", views: "100w+", likes: "8.2w", type: "爆款" },
      { title: "平价水乳测评", views: "52w+", likes: "3.1w", type: "爆款" },
      { title: "敏感肌修护指南", views: "28w+", likes: "1.8w", type: "高互动" },
    ],
  },
  {
    name: "小红书",
    account: "慢慢Anki",
    avatar: "📕",
    themeColor: "rgba(216,164,143,0.08)",
    borderColor: "rgba(216,164,143,0.15)",
    accentColor: "rgba(216,164,143,0.6)",
    stats: [
      { label: "粉丝", value: "4.2w", icon: Users },
      { label: "获赞与收藏", value: "18w", icon: Heart },
      { label: "笔记", value: "150+", icon: FileText },
    ],
    link: "#",
    highlights: [
      { title: "学生党护肤清单", views: "35w+", likes: "2.4w", type: "爆款" },
      { title: "黄皮显白穿搭", views: "18w+", likes: "1.2w", type: "高收藏" },
      { title: "痘肌急救方案", views: "12w+", likes: "8k", type: "高互动" },
    ],
  },
  {
    name: "得物",
    account: "慢慢Anki",
    avatar: "👟",
    themeColor: "rgba(216,164,143,0.06)",
    borderColor: "rgba(216,164,143,0.12)",
    accentColor: "rgba(216,164,143,0.5)",
    stats: [
      { label: "粉丝", value: "1.2w", icon: Users },
      { label: "获赞", value: "5.8w", icon: Heart },
      { label: "内容", value: "80+", icon: FileText },
    ],
    link: "#",
    highlights: [
      { title: "好物开箱合集", views: "8w+", likes: "5k", type: "爆款" },
      { title: "平价好物推荐", views: "4.5w+", likes: "3.2k", type: "高转化" },
    ],
  },
];

export function ContentSection({ visible, onClose }: Props) {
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
                Content Creation
              </h2>
              <p className="text-sm font-light max-w-lg" style={{ color: "rgba(60,50,42,0.6)" }}>
                运营3个平台自媒体矩阵，粉丝总量9w+，累计发布400+内容，单篇最高浏览量100w+
              </p>
              <div className="mt-5 h-px" style={{ background: "linear-gradient(to right, rgba(216,164,143,0.25), transparent)" }} />
            </motion.div>

            <div className="space-y-10">
              {platforms.map((platform, pi) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + pi * 0.08, duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xl">{platform.avatar}</span>
                    <div>
                      <h3 className="text-base font-medium" style={{ color: "#333" }}>{platform.name}</h3>
                      <p className="text-xs" style={{ color: "rgba(60,50,42,0.5)" }}>@{platform.account}</p>
                    </div>
                    {platform.link !== "#" && (
                      <a href={platform.link} target="_blank" rel="noopener noreferrer" className="ml-auto transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" style={{ color: "rgba(140,125,110,0.3)" }} />
                      </a>
                    )}
                  </div>

                  {/* Stats — Apple-clean cards */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {platform.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl p-4"
                        style={{
                          background: "white",
                          boxShadow: "0 1px 3px rgba(80,65,55,0.04), 0 4px 12px rgba(80,65,55,0.03)",
                        }}
                      >
                        <div className="flex items-center gap-1.5 mb-2">
                          <stat.icon className="w-3 h-3" style={{ color: "rgba(140,125,110,0.3)" }} />
                          <span className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(140,125,110,0.4)" }}>{stat.label}</span>
                        </div>
                        <span className="text-xl font-light" style={{ color: "#333" }}>{stat.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlight cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {platform.highlights.map((h, hi) => (
                      <div
                        key={hi}
                        className="rounded-xl p-4 transition-all duration-300 hover:-translate-y-0.5"
                        style={{
                          background: "white",
                          boxShadow: "0 1px 3px rgba(80,65,55,0.04), 0 4px 12px rgba(80,65,55,0.03)",
                        }}
                      >
                        <span
                          className="inline-block text-[9px] px-2 py-0.5 rounded-full mb-3"
                          style={{ background: platform.themeColor, color: platform.accentColor }}
                        >
                          {h.type}
                        </span>
                        <h4 className="text-sm font-medium mb-3" style={{ color: "#444" }}>{h.title}</h4>
                        <div className="flex gap-4 text-[11px]" style={{ color: "rgba(60,50,42,0.4)" }}>
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{h.views}</span>
                          <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{h.likes}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-14 pt-8"
              style={{ borderTop: "1px solid rgba(216,164,143,0.12)" }}
            >
              <div className="grid grid-cols-4 gap-6 text-center">
                {[
                  { label: "全平台粉丝", value: "9w+" },
                  { label: "累计内容", value: "400+" },
                  { label: "爆文率", value: "36%" },
                  { label: "商业变现", value: "15w+" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-xl font-light mb-1" style={{ color: "#C4907A" }}>{s.value}</div>
                    <div className="text-[10px] tracking-wider" style={{ color: "rgba(60,50,42,0.4)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
