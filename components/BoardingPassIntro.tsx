"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Anchor, Compass, Ship, Ticket, Sparkles } from "lucide-react";
import { EVENT_INFO, fireMaritimeConfetti } from "@/lib/invitation";
import { CompassRoseSvg, ContainerShipSvg } from "./MaritimeVectors";

interface BoardingPassIntroProps {
  guestName: string;
  onOpen: () => void;
}

export default function BoardingPassIntro({
  guestName,
  onOpen,
}: BoardingPassIntroProps) {
  const handleOpenClick = () => {
    fireMaritimeConfetti();
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.97 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 maritime-sky-bg nautical-grid overflow-y-auto"
    >
      {/* Subtle floating compass backdrop */}
      <div className="pointer-events-none absolute top-8 right-6 opacity-15 text-[#0F294A]">
        <CompassRoseSvg className="w-28 h-28 sm:w-40 sm:h-40 animate-[spin_45s_linear_infinite]" />
      </div>
      <div className="pointer-events-none absolute bottom-10 left-4 opacity-20">
        <ContainerShipSvg className="w-32 h-14 sm:w-44 sm:h-20" />
      </div>

      <motion.div
        initial={{ y: 28, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, type: "spring", bounce: 0.25 }}
        className="relative w-full max-w-md my-auto"
      >
        {/* Boarding Pass Card */}
        <div className="relative rounded-3xl bg-white shadow-[0_24px_60px_rgba(15,41,74,0.22)] border-2 border-[#0F294A]/15 overflow-hidden">
          {/* Top Navy Header Strip */}
          <div className="bg-gradient-to-r from-[#0F294A] via-[#1E3A8A] to-[#0F294A] px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#0F294A] shadow-sm">
                  <Ship className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#BAE6FD]">
                    MARITIME BOARDING PASS
                  </p>
                  <p className="font-display text-xs sm:text-sm font-bold tracking-wide">
                    VÉ LÊN TÀU HẢI TRÌNH TỐT NGHIỆP
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#BAE6FD]/40 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#BAE6FD]">
                UTH-2026
              </span>
            </div>
          </div>

          {/* Main Pass Content */}
          <div className="px-5 pt-5 pb-4 sm:px-7">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#1E3A8A]/70 mb-3">
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#EA580C]" />
                {EVENT_INFO.major}
              </span>
              <span>10.80°N • 106.71°E</span>
            </div>

            {/* Guest Name Highlight */}
            <div className="rounded-2xl bg-gradient-to-br from-[#E0F2FE]/80 to-[#BAE6FD]/50 border border-[#0F294A]/10 p-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E3A8A]/80">
                Hành khách danh dự • Guest of Honor
              </p>
              <p className="mt-1.5 font-display text-2xl sm:text-3xl font-black tracking-tight text-[#0F294A] break-words">
                THÂN MỜI: <span className="text-[#EA580C]">{guestName}</span>
              </p>
            </div>

            {/* Voyage Route Summary */}
            <div className="mt-4 grid grid-cols-3 items-center gap-2 text-center">
              <div>
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Khởi hành
                </p>
                <p className="font-display text-base sm:text-lg font-extrabold text-[#0F294A]">
                  15:00
                </p>
                <p className="text-[11px] text-slate-600">27/12/2026</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[#EA580C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0F294A]" />
                  <span className="h-[2px] w-10 border-t-2 border-dashed border-[#EA580C]" />
                  <Anchor className="w-4 h-4 shrink-0" />
                  <span className="h-[2px] w-10 border-t-2 border-dashed border-[#EA580C]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0F294A]" />
                </div>
                <span className="mt-1 font-mono text-[10px] font-semibold text-[#1E3A8A]">
                  HẢI TRÌNH UTH
                </span>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Bến đỗ
                </p>
                <p className="font-display text-base sm:text-lg font-extrabold text-[#0F294A]">
                  UTH
                </p>
                <p className="text-[11px] text-slate-600">02 Võ Oanh</p>
              </div>
            </div>
          </div>

          {/* Perforated Divider with Side Cutouts */}
          <div className="relative flex items-center my-1">
            <div className=" -ml-3.5 h-7 w-7 rounded-full bg-[#BAE6FD] border border-[#0F294A]/15 shrink-0" />
            <div className="flex-1 h-4 ticket-perforation opacity-35 mx-2" />
            <div className="-mr-3.5 h-7 w-7 rounded-full bg-[#BAE6FD] border border-[#0F294A]/15 shrink-0" />
          </div>

          {/* Bottom Stub + Open CTA */}
          <div className="px-5 pt-2 pb-6 sm:px-7 text-center">
            <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
              Một tấm vé đặc biệt đã được giữ sẵn cho bạn. Bấm nút bên dưới để
              mở thiệp và bắt đầu hải trình nhé!
            </p>

            <motion.button
              type="button"
              onClick={handleOpenClick}
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group relative w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] via-[#EA580C] to-[#F59E0B] bg-[length:200%_100%] px-6 py-4 font-display text-base sm:text-lg font-extrabold text-white shadow-[0_12px_28px_rgba(234,88,12,0.38)] transition-all duration-300 hover:bg-right cursor-pointer"
            >
              <Ticket className="w-5 h-5 transition-transform group-hover:-rotate-12" />
              <span>Mở Thiệp Mời</span>
              <Sparkles className="w-4 h-4 text-[#FEF3C7] animate-pulse" />
            </motion.button>

            <div className="mt-4 flex justify-center">
              <Image
                src="/images/uth-logo.png"
                alt="Logo Trường Đại học Giao thông Vận tải TP.HCM"
                width={1000}
                height={190}
                className="h-auto w-48 sm:w-56"
              />
            </div>
            <p className="mt-2 font-mono text-[10px] tracking-widest uppercase text-slate-400">
              CLASS OF 2026
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
