"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarPlus,
  ExternalLink,
  Phone,
  Copy,
  Check,
  Download,
  Navigation,
} from "lucide-react";
import { EVENT_INFO, downloadGraduationIcs } from "@/lib/invitation";
import TiltCard from "./TiltCard";

export default function LocationCard() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_INFO.phoneRaw);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const input = document.createElement("input");
      input.value = EVENT_INFO.phoneRaw;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    }
  };

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl"
      >
        <TiltCard maxTilt={4}>
          <div className="rounded-3xl bg-white/95 backdrop-blur-md shadow-[0_24px_55px_rgba(15,41,74,0.14)] border-2 border-[#0F294A]/15 overflow-hidden">
            {/* Top Harbor Header */}
            <div className="bg-gradient-to-r from-[#0F294A] via-[#1E3A8A] to-[#0F294A] px-6 py-5 text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F59E0B] text-[#0F294A] shadow">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BAE6FD]">
                    PORT OF ARRIVAL • ĐỊA ĐIỂM TỔ CHỨC
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold">
                    {EVENT_INFO.campusNote} — UTH
                  </h2>
                </div>
              </div>

              <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-xs text-[#BAE6FD]">
                {EVENT_INFO.dateDisplay}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Address & Action Buttons */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#EA580C]">
                    Tọa độ đón khách
                  </p>
                  <p className="mt-1.5 font-display text-xl sm:text-2xl font-black text-[#0F294A] leading-snug">
                    {EVENT_INFO.address}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    ({EVENT_INFO.campusNote} — {EVENT_INFO.university})
                  </p>
                </div>

                {/* Maps & Add to Calendar CTAs */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={EVENT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(234,88,12,0.3)] hover:brightness-105 transition"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Xem bản đồ Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>

                  <button
                    type="button"
                    onClick={downloadGraduationIcs}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F294A] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#1E3A8A] transition cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#F59E0B]" />
                    <span>Lưu vào lịch (.ics)</span>
                    <Download className="w-3.5 h-3.5 opacity-80" />
                  </button>

                  <a
                    href={EVENT_INFO.googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#0F294A]/20 bg-[#E0F2FE]/60 px-4 py-3 text-xs sm:text-sm font-bold text-[#0F294A] hover:bg-[#BAE6FD]/70 transition"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#EA580C]" />
                    <span>Google Calendar</span>
                  </a>
                </div>
              </div>

              {/* Contact & Closing Message Card */}
              <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#BAE6FD]/70 border border-[#0F294A]/12 p-5 sm:p-6 text-center space-y-4">
                <div>
                  <span className="inline-block rounded-full bg-[#EA580C] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                    Lời nhắn từ thuyền trưởng
                  </span>
                  <p className="mt-2.5 font-display text-xl sm:text-2xl font-black text-[#0F294A] tracking-tight">
                    “{EVENT_INFO.closingMessage}”
                  </p>
                </div>

                <div className="h-px bg-[#0F294A]/10" />

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]/80">
                    Khi tới cổng trường cứ alo ngay
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#0F294A] tracking-wider">
                    {EVENT_INFO.phoneDisplay}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:${EVENT_INFO.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1E3A8A] transition"
                    >
                      <Phone className="w-4 h-4 text-[#F59E0B]" />
                      <span>Gọi điện</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-[#0F294A]/20 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#0F294A] hover:bg-[#E0F2FE] transition cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">Đã copy!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#EA580C]" />
                          <span>Copy số</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
