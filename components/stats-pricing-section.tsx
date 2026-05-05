"use client"

import { useEffect, useRef, useState } from "react"
import { Check, X } from "lucide-react"

// Stats data
const stats = [
  { value: "90%", label: "製作成本節省" },
  { value: "5分鐘", label: "快速生成影片" },
  { value: "100+", label: "企業客戶信賴" },
  { value: "24/7", label: "全天候服務支援" },
]

// Comparison table data
const comparisonData = {
  headers: ["功能比較", "傳統影片製作", "我們的 AI 平台"],
  rows: [
    { feature: "製作時間", traditional: "2-4 週", ai: "5 分鐘", aiHighlight: true },
    { feature: "製作成本", traditional: "NT$ 50,000+", ai: "NT$ 2,000 起", aiHighlight: true },
    { feature: "需要專業技能", traditional: true, ai: false, aiHighlight: true },
    { feature: "需要演員/棚拍", traditional: true, ai: false, aiHighlight: true },
    { feature: "即時修改調整", traditional: false, ai: true, aiHighlight: true },
    { feature: "多語言支援", traditional: false, ai: true, aiHighlight: true },
    { feature: "品牌一致性", traditional: "需額外溝通", ai: "自動套用", aiHighlight: true },
  ],
}

// Pricing data
const pricingPlans = [
  {
    name: "入門版",
    price: "免費",
    period: "",
    description: "適合個人或小型團隊試用",
    features: [
      "每月 3 支影片",
      "720p 影片品質",
      "基本模板庫",
      "Email 支援",
    ],
    cta: "免費開始",
    highlighted: false,
  },
  {
    name: "專業版",
    price: "NT$ 2,000",
    period: "/月",
    description: "適合中小企業日常使用",
    features: [
      "每月 30 支影片",
      "1080p 影片品質",
      "完整模板庫",
      "優先客服支援",
      "品牌素材庫",
      "API 串接",
    ],
    cta: "立即升級",
    highlighted: true,
  },
  {
    name: "企業版",
    price: "聯繫我們",
    period: "",
    description: "適合大型企業與客製需求",
    features: [
      "無限影片生成",
      "4K 影片品質",
      "專屬客戶經理",
      "客製化模板",
      "SSO 單一登入",
      "SLA 服務保證",
    ],
    cta: "聯繫銷售",
    highlighted: false,
  },
]

export function StatsPricingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24"
      style={{
        background: "linear-gradient(to bottom, #FFFFFF 0%, #DDEAFB 100%)"
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div
          className={`mb-32 transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl font-bold text-[#006394] md:text-5xl lg:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-[#556987] md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table Section */}
        <div
          className={`mb-32 transition-all duration-1000 delay-200 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-center text-3xl font-bold text-[#006394] md:text-4xl">
            為什麼選擇我們？
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-[#556987]">
            與傳統影片製作方式相比，我們的 AI 平台為您帶來革命性的效率提升
          </p>

          <div className="overflow-hidden rounded-2xl bg-white/80 shadow-xl shadow-sky-100/50 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    {comparisonData.headers.map((header, index) => (
                      <th
                        key={index}
                        className={`px-6 py-5 text-left text-sm font-semibold ${
                          index === 0
                            ? "text-slate-700"
                            : index === 1
                            ? "text-slate-500"
                            : "text-[#006394]"
                        } ${index === 2 ? "bg-sky-50/50" : ""}`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.rows.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {typeof row.traditional === "boolean" ? (
                          row.traditional ? (
                            <Check className="h-5 w-5 text-slate-400" />
                          ) : (
                            <X className="h-5 w-5 text-slate-300" />
                          )
                        ) : (
                          row.traditional
                        )}
                      </td>
                      <td className="bg-sky-50/50 px-6 py-4 text-sm font-medium text-[#006394]">
                        {typeof row.ai === "boolean" ? (
                          row.ai ? (
                            <Check className="h-5 w-5 text-[#32B8DE]" />
                          ) : (
                            <X className="h-5 w-5 text-slate-300" />
                          )
                        ) : (
                          row.ai
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div
          className={`transition-all duration-1000 delay-400 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-center text-3xl font-bold text-[#006394] md:text-4xl">
            簡單透明的定價方案
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-[#556987]">
            選擇最適合您的方案，隨時可以升級或調整
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-[#32B8DE] to-[#006394] text-white shadow-2xl shadow-sky-300/30"
                    : "bg-white/80 shadow-xl shadow-sky-100/50 backdrop-blur-sm"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-1 text-xs font-semibold text-white">
                    最受歡迎
                  </div>
                )}

                <h3
                  className={`text-xl font-bold ${
                    plan.highlighted ? "text-white" : "text-[#006394]"
                  }`}
                >
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline">
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlighted ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`ml-1 text-sm ${
                        plan.highlighted ? "text-white/80" : "text-slate-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted ? "text-white/80" : "text-[#556987]"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check
                        className={`h-5 w-5 shrink-0 ${
                          plan.highlighted ? "text-white" : "text-[#32B8DE]"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-white/90" : "text-slate-600"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-all duration-300 ${
                    plan.highlighted
                      ? "bg-white text-[#006394] hover:bg-slate-100"
                      : "bg-[#32B8DE] text-white hover:bg-[#2aa8cc]"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
