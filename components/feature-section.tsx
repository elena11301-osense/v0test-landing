"use client"

import { useState, useEffect, useCallback } from "react"

type TabMode = "presenter" | "promoter"

interface ModeContent {
  titleEn: string
  titleCn: string
  subtitle: string
  description: string
  bullets: string[]
  videos: string[]
}

const modeData: Record<TabMode, ModeContent> = {
  presenter: {
    titleEn: "Presenter",
    titleCn: "模式",
    subtitle: "「我有硬實力，需要專業呈現」",
    description:
      "把內容說清楚，讓專業展現說服力\n支援 PPT/PDF/URL一鍵生成專屬腳本、數位分身與自動運鏡，讓你的溝通更具影響力！",
    bullets: [
      "教育訓練：快速製作培訓與技能教學",
      "SOP 說明：將繁瑣流程轉為直覺影音導覽",
      "溝通報告：讓數據簡報更具說服力",
    ],
    videos: [
      "https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4",
      "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4",
      "https://videos.pexels.com/video-files/3130284/3130284-uhd_2560_1440_30fps.mp4",
      "https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_30fps.mp4",
    ],
  },
  promoter: {
    titleEn: "Promoter",
    titleCn: "模式",
    subtitle: "「我有好產品，需要流量轉換」",
    description:
      "為曝光而生，為成效而設計\n可短時間測試 10 種不同風格的高畫質行銷影片，高效找出最高轉換的爆款素材！",
    bullets: [
      "產品介紹：快速產出專業感產品影片",
      "社群廣告：低成本測試多種腳本提升 ROI",
      "公司簡介：建立高品質品牌形象短片",
    ],
    videos: [
      "https://videos.pexels.com/video-files/5377684/5377684-uhd_2732_1440_25fps.mp4",
      "https://videos.pexels.com/video-files/5377700/5377700-uhd_2732_1440_25fps.mp4",
      "https://videos.pexels.com/video-files/6774125/6774125-uhd_2732_1440_25fps.mp4",
      "https://videos.pexels.com/video-files/7565438/7565438-uhd_2732_1440_25fps.mp4",
    ],
  },
}

export function FeatureSection() {
  const [activeTab, setActiveTab] = useState<TabMode>("promoter")
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const currentContent = modeData[activeTab]

  const nextVideo = useCallback(() => {
    setActiveVideoIndex((prev) => (prev + 1) % currentContent.videos.length)
  }, [currentContent.videos.length])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextVideo()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextVideo])

  const handleTabChange = (tab: TabMode) => {
    if (tab === activeTab) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveTab(tab)
      setActiveVideoIndex(0)
      setTimeout(() => setIsTransitioning(false), 50)
    }, 200)
  }

  const handleDotClick = (index: number) => {
    setActiveVideoIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section 
      className="relative min-h-screen w-full py-20"
      style={{
        background: "radial-gradient(ellipse 120% 80% at 50% -15%, #65ADE8 0%, #B1EDF8 35%, #FFFFFF 100%)"
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Capsule Tabs */}
        <div className="mb-16 flex justify-center">
          <div className="inline-flex rounded-full bg-white p-[3px] shadow-lg shadow-sky-100/50">
            <button
              onClick={() => handleTabChange("presenter")}
              className={`relative rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "presenter"
                  ? "text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {activeTab === "presenter" && (
                <span className="absolute inset-0 rounded-l-full rounded-r-none bg-[#32B8DE]" />
              )}
              <span className="relative z-10">Presenter 模式</span>
            </button>
            <button
              onClick={() => handleTabChange("promoter")}
              className={`relative rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "promoter"
                  ? "text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {activeTab === "promoter" && (
                <span className="absolute inset-0 rounded-r-full rounded-l-none bg-[#32B8DE]" />
              )}
              <span className="relative z-10">Promoter 模式</span>
            </button>
          </div>
        </div>

        {/* Two Column Layout - 40/60 split */}
        <div
          className={`flex flex-col items-center gap-16 lg:flex-row lg:gap-28 transition-all duration-300 ease-out ${
            isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
          }`}
        >
          {/* Left Side - Video Carousel (40%) */}
          <div className="w-full lg:w-[40%]">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900 shadow-2xl shadow-sky-200/50">
              {currentContent.videos.map((video, index) => (
                <video
                  key={`${activeTab}-${index}`}
                  src={video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    index === activeVideoIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="mt-6 flex justify-center gap-3">
              {currentContent.videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeVideoIndex
                      ? "w-8 bg-[#32B8DE]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to video ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Content (60%) */}
          <div className="flex w-full flex-col justify-center lg:w-[60%]">
            {/* Title with colored parts */}
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-[#006394]">{currentContent.titleEn}</span>{" "}
              <span className="text-[#556987]">{currentContent.titleCn}</span>
            </h2>

            {/* Subtitle */}
            <p className="mt-3 text-lg font-medium text-black">
              {activeTab === "presenter"
                ? "Presenter 模式："
                : "Promoter 模式："}
              {currentContent.subtitle}
            </p>

            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-black whitespace-pre-line">
              {currentContent.description}
            </p>

            {/* Section Label */}
            <p className="mt-8 text-sm font-medium text-[#556987]">適用場景：</p>

            {/* Bullet Points */}
            <ul className="mt-3 space-y-2">
              {currentContent.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3 leading-snug">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-[#556987] leading-snug">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-10">
              <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40">
                <span className="relative z-10">馬上試試</span>
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <svg
                  className="relative z-10 ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
