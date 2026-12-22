"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Award,
  PartyPopper,
  UserCheck,
  Compass,
} from "lucide-react";

const VOYAGE_STOPS = [
  {
    time: "15:00",
    port: "Trạm 01 • Cảng Đón Khách",
    title: "Đón khách & Check-in",
    description:
      "Chào đón các “cốt” cập cảng UTH, nhận vé kỷ niệm, gửi hoa và check-in những khung hình đầu tiên.",
    icon: UserCheck,
    accent: "bg-[#F59E0B] text-[#0F294A]",
  },
  {
    time: "15:30",
    port: "Trạm 02 • Boong Tàu Thanh Xuân",
    title: "Chụp ảnh lưu niệm tại UTH",
    description:
      "Cùng nhau lưu giữ khoảnh khắc rực rỡ dưới bầu trời Võ Oanh bên nón tốt nghiệp và cuộn bằng.",
    icon: Camera,
    accent: "bg-[#1E3A8A] text-white",
  },
  {
    time: "16:30",
    port: "Trạm 03 • Hải Đăng Vinh Danh",
    title: "Trao bằng & Vinh danh",
    description:
      "Khoảnh khắc đánh dấu hành trình Kinh tế Vận tải Biển khép lại trọn vẹn để mở ra đại dương mới.",
    icon: Award,
    accent: "bg-[#EA580C] text-white",
  },
  {
    time: "17:30",
    port: "TRẠM 04 • KHỞI HÀNH MỚI",
    title: "Chào tạm biệt & Lên đường",
    description:
      "Gửi lời chào khép lại chặng đường sinh viên, sẵn sàng cho những vùng biển và mục tiêu tiếp theo.",
    icon: PartyPopper,
    accent: "bg-[#0F294A] text-[#F59E0B]",
  },
] as const;

export default function TimelineSection() {
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#0F294A]/15 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-[#EA580C] shadow-sm">
            <Compass className="w-3.5 h-3.5" />
            Sơ đồ hải trình • Voyage Timeline
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-black text-[#0F294A]">
            Lộ Trình Buổi Lễ Tốt Nghiệp
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#1E3A8A]/85 max-w-xl mx-auto">
            Theo dấu hải trình từ lúc đón khách tại bến UTH cho tới bữa tiệc chia
            vui cuối ngày.
          </p>
        </motion.div>

        {/* Winding Nautical Route Container */}
        <div className="relative">
          {/* Desktop Center Curved Dashed Sea Route SVG */}
          <svg
            className="hidden md:block pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 h-[calc(100%-2rem)] w-44"
            viewBox="0 0 180 620"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M90 15 C 165 95, 165 155, 90 210 C 15 265, 15 335, 90 400 C 165 465, 165 535, 90 600"
              stroke="#0F294A"
              strokeOpacity="0.28"
              strokeWidth="3.5"
              strokeDasharray="9 9"
              strokeLinecap="round"
            />
            {/* Swirling directional arrows along the route */}
            <path
              d="M138 112 L145 124 L132 124"
              stroke="#EA580C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42 298 L35 310 L48 310"
              stroke="#EA580C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M138 492 L145 504 L132 504"
              stroke="#EA580C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Mobile Left Curved Dashed Line */}
          <div
            className="md:hidden pointer-events-none absolute left-6 top-6 bottom-6 w-0.5 border-l-[3px] border-dashed border-[#0F294A]/25"
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-8">
            {VOYAGE_STOPS.map((stop, index) => {
              const Icon = stop.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={stop.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`relative flex items-start md:items-center gap-4 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Mobile Waypoint Icon */}
                  <div
                    className={`md:hidden relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md border-2 border-white ${stop.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card */}
                  <div className="w-full md:w-[calc(50%-2.75rem)]">
                    <div className="rounded-2xl bg-white/95 backdrop-blur p-5 shadow-[0_12px_30px_rgba(15,41,74,0.1)] border border-[#0F294A]/12 hover:border-[#F59E0B]/60 transition-colors">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                          {stop.port}
                        </span>
                        <span className="rounded-full bg-[#E0F2FE] px-3 py-0.5 font-mono text-xs font-bold text-[#0F294A]">
                          {stop.time}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#0F294A]">
                        {stop.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {stop.description}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Center Waypoint Node */}
                  <div className="hidden md:flex relative z-10 w-22 justify-center shrink-0">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl shadow-lg border-4 border-[#E0F2FE] ${stop.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Desktop Spacer */}
                  <div className="hidden md:block md:w-[calc(50%-2.75rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
