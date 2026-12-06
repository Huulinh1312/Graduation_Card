"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Ship } from "lucide-react";
import { EVENT_INFO } from "@/lib/invitation";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

const subscribeNoop = () => () => {};

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_INFO.targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

export default function CountdownTimer() {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    arrived: false,
  });

  useEffect(() => {
    const immediate = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 0);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(immediate);
      clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Ngày", value: timeLeft.days },
    { label: "Giờ", value: timeLeft.hours },
    { label: "Phút", value: timeLeft.minutes },
    { label: "Giây", value: timeLeft.seconds },
  ];

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-[#0F294A] via-[#1E3A8A] to-[#0F294A] p-6 sm:p-10 text-white shadow-[0_24px_50px_rgba(15,41,74,0.28)] border border-[#BAE6FD]/20 relative overflow-hidden"
      >
        {/* Subtle top accent glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#F59E0B]/15 blur-3xl" />

        <div className="relative text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#BAE6FD]">
            <CalendarClock className="w-4 h-4 text-[#F59E0B]" />
            <span>Đếm ngược giờ tàu cập bến (GMT+7)</span>
          </div>

          <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            {EVENT_INFO.dateDisplay}
          </h2>
          <p className="mt-1 font-mono text-sm font-semibold text-[#F59E0B] tracking-widest">
            ({EVENT_INFO.dateShort})
          </p>

          {mounted && timeLeft.arrived ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#F59E0B] px-6 py-4 font-display text-lg font-extrabold text-[#0F294A]">
              <Ship className="w-5 h-5" />
              <span>Chuyến tàu tốt nghiệp đã cập bến UTH!</span>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-xl mx-auto">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 py-3.5 sm:py-5 px-2 flex flex-col items-center justify-center shadow-inner"
                >
                  <span className="font-mono text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white tabular-nums">
                    {mounted ? String(unit.value).padStart(2, "0") : "--"}
                  </span>
                  <span className="mt-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#BAE6FD]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
