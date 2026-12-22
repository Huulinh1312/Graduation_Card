"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Anchor,
  Compass,
  GraduationCap,
  Share2,
  Ticket,
  Sparkles,
} from "lucide-react";
import { EVENT_INFO } from "@/lib/invitation";
import TiltCard from "./TiltCard";
import {
  CompassRoseSvg,
  ContainerShipSvg,
  GradCapDiplomaSvg,
  HarborCraneSvg,
} from "./MaritimeVectors";

interface HeroSectionProps {
  guestName: string;
  onOpenLinkGenerator: () => void;
  onReplayIntro: () => void;
}

export default function HeroSection({
  guestName,
  onOpenLinkGenerator,
  onReplayIntro,
}: HeroSectionProps) {
  return (
    <section className="relative pt-14 pb-12 sm:pt-16 sm:pb-16 overflow-hidden">
      {/* Decorative Maritime Illustrations */}
      <div className="pointer-events-none absolute top-14 left-2 sm:left-8 opacity-20 text-[#0F294A]">
        <CompassRoseSvg className="w-24 h-24 sm:w-36 sm:h-36 animate-[spin_60s_linear_infinite]" />
      </div>
      <div className="pointer-events-none absolute top-20 right-0 sm:right-6 opacity-20">
        <HarborCraneSvg className="w-24 h-24 sm:w-36 sm:h-36" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur border border-[#0F294A]/15 px-3.5 py-1.5 text-xs font-semibold text-[#0F294A] shadow-sm hover:bg-white transition cursor-pointer"
          >
            <Ticket className="w-3.5 h-3.5 text-[#EA580C]" />
            <span>Xem vé lên tàu</span>
          </button>

          <button
            type="button"
            onClick={onOpenLinkGenerator}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F294A] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1E3A8A] transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Tạo link mời bạn bè</span>
          </button>
        </div>

        {/* University & Major Crest */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="mb-4 inline-flex rounded-xl bg-white/90 px-4 py-2.5 shadow-sm">
            <Image
              src="/images/uth-logo.png"
              alt="Logo Trường Đại học Giao thông Vận tải TP.HCM"
              width={1000}
              height={190}
              priority
              className="h-auto w-44 sm:w-52"
            />
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-[#0F294A]/15 px-4 py-2 shadow-sm mb-5">
            <Anchor className="w-4 h-4 text-[#EA580C]" />
            <span className="text-xs sm:text-sm font-bold text-[#0F294A] tracking-wide">
              {EVENT_INFO.university}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-mono font-semibold uppercase tracking-[0.16em] text-[#1E3A8A] mb-3">
            <Compass className="w-4 h-4 text-[#F59E0B]" />
            <span>
              Chuyên ngành: {EVENT_INFO.major} ({EVENT_INFO.majorEn})
            </span>
          </div>

          {/* Main Headline */}
          <div className="relative inline-block">
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#0F294A] leading-[1.06]">
              {EVENT_INFO.headline}
            </h1>
            <motion.div
              animate={{ rotate: [0, -6, 6, 0], y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-7 -right-12"
            >
              <GradCapDiplomaSvg className="w-14 h-14 drop-shadow" />
            </motion.div>
          </div>

          <p className="mt-3 text-base sm:text-lg font-medium text-[#1E3A8A] max-w-2xl mx-auto leading-relaxed">
            “{EVENT_INFO.subtitle}”
          </p>

          {/* Personalized Guest Invitation Banner */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="mt-6 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-2xl bg-gradient-to-r from-[#0F294A] via-[#1E3A8A] to-[#0F294A] px-6 py-3.5 text-white shadow-[0_14px_30px_rgba(15,41,74,0.2)] border border-[#BAE6FD]/30"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#BAE6FD]">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              Boarding Pass To
            </span>
            <span className="font-display text-xl sm:text-2xl font-black tracking-wide">
              THÂN MỜI:{" "}
              <span className="text-[#F59E0B] underline decoration-[#F59E0B]/50 decoration-2 underline-offset-4">
                {guestName}
              </span>
            </span>
          </motion.div>
        </motion.div>

        {/* Dual Photo Frames: Graduate Portrait + UTH Campus */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Graduate Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="md:col-span-5"
          >
            <TiltCard maxTilt={6}>
              <div className="relative rounded-3xl bg-white p-3.5 sm:p-4 shadow-[0_20px_45px_rgba(15,41,74,0.16)] border-2 border-[#0F294A]/15">
                {/* Corner maritime tape/stamp */}
                <div className="absolute -top-3.5 left-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3.5 py-1 text-xs font-extrabold text-[#0F294A] shadow-md">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>TÂN CỬ NHÂN 2026</span>
                </div>

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#E0F2FE] border border-[#0F294A]/10">
                  <Image
                    src="/images/avatar.jpg"
                    alt="Ảnh chân dung nhân vật chính Lễ Tốt Nghiệp UTH"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-display text-sm font-bold text-[#0F294A]">
                      Thuyền trưởng hải trình mới
                    </p>
                    <p className="text-xs text-slate-500">
                      Kinh tế Vận tải Biển • UTH
                    </p>
                  </div>
                  <Anchor className="w-5 h-5 text-[#EA580C]" />
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* UTH Campus Frame + Brief Maritime Welcome */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="md:col-span-7 space-y-5"
          >
            <TiltCard maxTilt={5}>
              <div className="relative rounded-3xl bg-white p-3.5 sm:p-4 shadow-[0_20px_45px_rgba(15,41,74,0.14)] border-2 border-[#0F294A]/15">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E0F2FE] border border-[#0F294A]/10">
                  <Image
                    src="/images/uth-campus.jpg"
                    alt="Khuôn viên Trường Đại học Giao thông Vận tải TP.HCM (UTH)"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-[#0F294A]/85 backdrop-blur px-3 py-1 text-[11px] font-mono font-semibold text-[#BAE6FD]">
                    CAMPUS • UTH
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-display text-sm sm:text-base font-bold text-[#0F294A]">
                      Trường ĐH Giao thông Vận tải TP.HCM (UTH)
                    </p>
                    <p className="text-xs text-slate-600">
                      Nơi lưu giữ trọn vẹn thanh xuân & những hải trình rực rỡ
                    </p>
                  </div>
                  <ContainerShipSvg className="w-20 h-9 shrink-0" />
                </div>
              </div>
            </TiltCard>

            {/* Quick Summary Strip */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white/85 backdrop-blur border border-[#0F294A]/12 p-4 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C] font-bold">
                  Ngày cập bến
                </p>
                <p className="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F294A]">
                  {EVENT_INFO.dateShort}
                </p>
                <p className="text-xs text-slate-600">Chủ Nhật • 15:00</p>
              </div>
              <div className="rounded-2xl bg-white/85 backdrop-blur border border-[#0F294A]/12 p-4 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C] font-bold">
                  Cảng đón khách
                </p>
                <p className="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F294A]">
                  02 Võ Oanh
                </p>
                <p className="text-xs text-slate-600">
                  P. Thạnh Mỹ Tây, TP.HCM
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
