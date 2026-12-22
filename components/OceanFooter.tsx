"use client";

import React from "react";
import Image from "next/image";
import { Anchor, Compass } from "lucide-react";
import { EVENT_INFO } from "@/lib/invitation";
import { ContainerShipSvg } from "./MaritimeVectors";

export default function OceanFooter() {
  return (
    <footer className="relative mt-8 pt-20 pb-12 overflow-hidden bg-gradient-to-b from-transparent via-[#BAE6FD]/50 to-[#0F294A] text-white">
      {/* Bobbing Container Ship on the Horizon */}
      <div className="pointer-events-none relative mx-auto max-w-5xl px-6">
        <div className="animate-wave-slow flex justify-center sm:justify-end pr-4 mb-1">
          <ContainerShipSvg className="w-28 h-12 sm:w-36 sm:h-16" />
        </div>
      </div>

      {/* Layered Animated SVG Ocean Waves */}
      <div className="pointer-events-none relative w-full overflow-hidden leading-none -mb-1">
        <svg
          className="animate-wave-fast w-[112%] -ml-[6%] h-14 sm:h-20 text-[#1E3A8A]/70"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,48 C240,110 480,-10 720,48 C960,106 1200,8 1440,56 L1440,120 L0,120 Z"
          />
        </svg>

        <svg
          className="animate-wave-slow -mt-12 sm:-mt-16 w-[114%] -ml-[7%] h-14 sm:h-20 text-[#0F294A]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,64 C300,10 600,115 900,52 C1150,0 1320,76 1440,42 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      {/* Footer Content on Deep Sea Navy */}
      <div className="bg-[#0F294A] px-4 pt-6 pb-8 text-center">
        <div className="mx-auto max-w-3xl space-y-3">
          <div className="flex justify-center">
            <div className="rounded-xl bg-white px-3 py-2 shadow-sm">
              <Image
                src="/images/uth-logo.png"
                alt="Logo Trường Đại học Giao thông Vận tải TP.HCM"
                width={1000}
                height={190}
                className="h-auto w-44 sm:w-52"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-[#F59E0B]">
            <Anchor className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              {EVENT_INFO.major} • UTH
            </span>
            <Compass className="w-4 h-4" />
          </div>

          <p className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
            {EVENT_INFO.closingMessage}
          </p>

          <p className="text-xs sm:text-sm text-[#BAE6FD]/90">
            {EVENT_INFO.dateDisplay} • {EVENT_INFO.address}
          </p>

          <p className="pt-2 font-mono text-[11px] text-[#BAE6FD]/60">
            Trường ĐH Giao thông Vận tải TP.HCM (UTH) • Class of 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
