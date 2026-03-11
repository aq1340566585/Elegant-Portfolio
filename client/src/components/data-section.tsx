import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, BarChart3, Target, ArrowUpRight } from "lucide-react";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const cases = [
  {
    title: "全国300+社区场地资源盘活",
    tag: "存量运营",
    background: "碧桂园服务集团全国300+社区场地出租率仅10%，大量物业用房闲置，缺乏系统化运营策略。",
    action: [
      "梳理资源结构与收益表现，搭建「城市等级 × 项目规模」指标模型",
      "建立资源画像分类机制，匹配商家核心痛点制定差异化招商策略",
      "引入AI数据分析工具优化招商SOP，缩短决策链路",
    ],
    result: [
      { label: "出租率", from: "10%", to: "51%", duration: "3个月" },
      { label: "新增营收", value: "500万+" },
      { label: "招商周期", value: "缩短15%" },
    ],
  },
  {
    title: "400+项目场地价值评估体系",
    tag: "数据建模",
    background: "管理400+项目场地数据，缺乏统一的评估标准，业务推进效率低下。",
    action: [
      "构建【项目价值评估模型】进行结构化评估实现项目分层",
      "基于数据洞察制定差异化运营策略",
      "建立数据驱动的决策机制，量化业务推进效果",
    ],
    result: [
      { label: "场地得分", value: "提升20%" },
      { label: "业务推进率", value: "提升60%" },
      { label: "转化率", value: "提升20%" },
    ],
  },
  {
    title: "直饮水机新业务0→1验证",
    tag: "商业化",
    background: "新业务线缺乏标准化流程，需要从零搭建业务模式并验证商业可行性。",
    action: [
      "搭建直饮水机业务从0到1标准化SOP",
      "推动42台设备跑通业务模式",
      "优化充电桩运维SOP，降低离线率",
    ],
    result: [
      { label: "设备跑通", value: "42台" },
      { label: "离线率", from: "3.7%", to: "1.7%" },
    ],
  },
];

export function DataSection({ visible, onClose }: Props) {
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
                Data Driven
              </h2>
              <p className="text-sm font-light max-w-lg" style={{ color: "rgba(60,50,42,0.6)" }}>
                以数据洞察驱动决策，构建指标模型实现资源优化配置，用结构化思维解决复杂业务问题
              </p>
              <div className="mt-5 h-px" style={{ background: "linear-gradient(to right, rgba(143,163,184,0.3), transparent)" }} />
            </motion.div>

            <div className="space-y-8">
              {cases.map((c, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + ci * 0.1, duration: 0.5 }}
                  className="rounded-2xl p-6"
                  style={{
                    background: "white",
                    boxShadow: "0 1px 3px rgba(80,65,55,0.04), 0 6px 20px rgba(80,65,55,0.03)",
                  }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <BarChart3 className="w-4 h-4" style={{ color: "rgba(143,163,184,0.5)" }} />
                      <h3 className="text-base font-medium" style={{ color: "#333" }}>{c.title}</h3>
                    </div>
                    <span
                      className="text-[9px] px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(143,163,184,0.1)", color: "rgba(143,163,184,0.65)" }}
                    >
                      {c.tag}
                    </span>
                  </div>

                  {/* BAR layout */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Background */}
                    <div className="rounded-xl p-4" style={{ background: "rgba(244,241,237,0.6)" }}>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <Target className="w-3 h-3" style={{ color: "rgba(140,125,110,0.3)" }} />
                        <span className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(140,125,110,0.4)" }}>背景</span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(50,42,36,0.6)" }}>{c.background}</p>
                    </div>

                    {/* Action */}
                    <div className="rounded-xl p-4" style={{ background: "rgba(244,241,237,0.6)" }}>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <ArrowUpRight className="w-3 h-3" style={{ color: "rgba(140,125,110,0.3)" }} />
                        <span className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(140,125,110,0.4)" }}>行动</span>
                      </div>
                      <ul className="space-y-1.5">
                        {c.action.map((a, ai) => (
                          <li key={ai} className="text-sm leading-relaxed flex gap-1.5" style={{ color: "rgba(50,42,36,0.6)" }}>
                            <span style={{ color: "rgba(143,163,184,0.4)" }}>·</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Result */}
                    <div className="rounded-xl p-4" style={{ background: "rgba(143,163,184,0.06)" }}>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <TrendingUp className="w-3 h-3" style={{ color: "rgba(143,163,184,0.5)" }} />
                        <span className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(143,163,184,0.5)" }}>结果</span>
                      </div>
                      <div className="space-y-2.5">
                        {c.result.map((r, ri) => (
                          <div key={ri} className="flex items-center justify-between">
                            <span className="text-sm" style={{ color: "rgba(50,42,36,0.5)" }}>{r.label}</span>
                            <span className="text-sm font-medium">
                              {"from" in r ? (
                                <span style={{ color: "rgba(80,65,55,0.5)" }}>
                                  {r.from} → <span style={{ color: "rgba(143,163,184,0.8)" }}>{r.to}</span>
                                  {r.duration && <span className="text-xs ml-1" style={{ color: "rgba(140,125,110,0.3)" }}>({r.duration})</span>}
                                </span>
                              ) : (
                                <span style={{ color: "rgba(143,163,184,0.75)" }}>{r.value}</span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
