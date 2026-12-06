"use client";

import React, { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareHeart,
  Send,
  CheckCircle2,
  Clock,
  X,
  Anchor,
  Sparkles,
} from "lucide-react";
import { fireMaritimeConfetti } from "@/lib/invitation";

export type AttendanceStatus = "attending" | "late";

export interface GuestWish {
  id: string;
  name: string;
  status: AttendanceStatus;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = "uth_graduation_rsvp_wishes_2026";

const INITIAL_SEED_WISHES: GuestWish[] = [
  {
    id: "seed-1",
    name: "Thủy Thủ KTVTB",
    status: "attending",
    message:
      "Chúc mừng tân cử nhân Kinh tế Vận tải Biển! Chắc chắn có mặt đúng 15:00 tại sảnh UTH để chụp bộ ảnh để đời nhé!",
    createdAt: "27/12/2026 • Mẫu lời chúc",
  },
  {
    id: "seed-2",
    name: "Hội Bạn Thân UTH",
    status: "attending",
    message:
      "Thuận buồm xuôi gió trên chặng đường sự nghiệp sắp tới nha cốt ơi! Hẹn gặp tại 02 Võ Oanh.",
    createdAt: "27/12/2026 • Mẫu lời chúc",
  },
];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedWishes: GuestWish[] = INITIAL_SEED_WISHES;

function subscribeWishes(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function getWishesSnapshot(): GuestWish[] {
  if (typeof window === "undefined") return INITIAL_SEED_WISHES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedWishes;
    cachedRaw = raw;
    if (!raw) {
      cachedWishes = INITIAL_SEED_WISHES;
      return cachedWishes;
    }
    const parsed = JSON.parse(raw) as GuestWish[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      cachedWishes = parsed;
      return cachedWishes;
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_SEED_WISHES;
}

function getServerWishesSnapshot(): GuestWish[] {
  return INITIAL_SEED_WISHES;
}

function persistWishes(nextWishes: GuestWish[]) {
  const serialized = JSON.stringify(nextWishes);
  cachedRaw = serialized;
  cachedWishes = nextWishes;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((l) => l());
}

interface RsvpModalProps {
  defaultGuestName: string;
}

export default function RsvpModal({ defaultGuestName }: RsvpModalProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const wishes = useSyncExternalStore(
    subscribeWishes,
    getWishesSnapshot,
    getServerWishesSnapshot
  );

  const [customName, setCustomName] = useState<string | null>(null);
  const [status, setStatus] = useState<AttendanceStatus>("attending");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const displayName = customName ?? defaultGuestName;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = displayName.trim() || "Bạn thân mến";
    const trimmedMessage =
      message.trim() ||
      (status === "attending"
        ? "Chúc mừng tốt nghiệp! Mình sẽ có mặt đúng giờ tại UTH nhé!"
        : "Chúc mừng tốt nghiệp! Có thể mình ghé trễ xíu nhưng nhất định sẽ tới chung vui!");

    const nowLabel = new Intl.DateTimeFormat("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
    }).format(new Date());

    const newWish: GuestWish = {
      id: `wish-${Date.now()}`,
      name: trimmedName,
      status,
      message: trimmedMessage,
      createdAt: nowLabel,
    };

    persistWishes([newWish, ...wishes]);

    setMessage("");
    setSubmittedNotice(true);
    fireMaritimeConfetti();

    setTimeout(() => {
      setSubmittedNotice(false);
      setIsModalOpen(false);
    }, 1100);
  };

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* RSVP Call-to-action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-3xl bg-white/95 backdrop-blur p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,41,74,0.12)] border-2 border-[#0F294A]/12 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#0F294A]">
            <Anchor className="w-3.5 h-3.5 text-[#EA580C]" />
            Nhật ký hải trình • RSVP
          </span>

          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-black text-[#0F294A]">
            Xác Nhận Tham Dự &amp; Gửi Lời Chúc
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Cho mình biết bạn có lên tàu chung vui được không, và để lại vài dòng
            lưu bút vào nhật ký hải trình nhé!
          </p>

          <div className="mt-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-7 py-4 font-display text-base font-extrabold text-white shadow-[0_12px_28px_rgba(234,88,12,0.34)] hover:brightness-105 transition cursor-pointer"
            >
              <MessageSquareHeart className="w-5 h-5" />
              <span>Xác nhận tham dự &amp; Gửi lời chúc</span>
              <Sparkles className="w-4 h-4 text-[#FEF3C7]" />
            </motion.button>
          </div>
        </motion.div>

        {/* Guestbook Wall: Nhật ký hải trình */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F294A] flex items-center gap-2">
              <span>Nhật ký hải trình</span>
              <span className="rounded-full bg-[#0F294A] px-2.5 py-0.5 font-mono text-xs text-[#F59E0B]">
                {wishes.length}
              </span>
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Lời chúc từ đồng đội
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishes.map((wish, idx) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.05, 0.25) }}
                className="rounded-2xl bg-white/90 backdrop-blur border border-[#0F294A]/12 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <p className="font-display text-base font-extrabold text-[#0F294A]">
                      {wish.name}
                    </p>
                    {wish.status === "attending" ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="w-3 h-3" />
                        Sẽ tham gia
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                        <Clock className="w-3 h-3" />
                        Có thể đến trễ
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    “{wish.message}”
                  </p>
                </div>

                <p className="mt-3 font-mono text-[11px] text-slate-400">
                  {wish.createdAt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* RSVP Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F294A]/60 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white border-2 border-[#0F294A]/15 shadow-2xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#0F294A] to-[#1E3A8A] px-6 py-4 text-white flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#BAE6FD]">
                    HẢI TRÌNH UTH • RSVP
                  </p>
                  <h3 className="font-display text-lg font-extrabold">
                    Ghi Danh Lên Tàu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Đóng hộp thoại RSVP"
                  className="rounded-full bg-white/10 p-1.5 hover:bg-white/20 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F294A] mb-1.5"
                  >
                    Tên của “Cốt”
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh, Hoàng Nam..."
                    className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F294A] focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#0F294A] mb-2">
                    Trạng thái tham dự
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStatus("attending")}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                        status === "attending"
                          ? "border-[#0F294A] bg-[#0F294A] text-white shadow-sm"
                          : "border-[#0F294A]/20 bg-white text-[#0F294A] hover:bg-[#E0F2FE]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                      <span>Sẽ tham gia</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStatus("late")}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                        status === "late"
                          ? "border-[#EA580C] bg-[#EA580C] text-white shadow-sm"
                          : "border-[#0F294A]/20 bg-white text-[#0F294A] hover:bg-[#E0F2FE]"
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      <span>Có thể đến trễ</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F294A] mb-1.5"
                  >
                    Lời chúc gửi thuyền trưởng
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Viết vài lời chúc tốt nghiệp thật cháy hoặc lời nhắn nhủ nhé..."
                    className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F294A] focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 resize-none"
                  />
                </div>

                {submittedNotice ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-center text-sm font-bold text-emerald-700">
                    Đã ghi danh lên tàu &amp; lưu lời chúc thành công!
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-5 py-3.5 font-display text-sm sm:text-base font-extrabold text-white shadow-lg hover:brightness-105 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Gửi xác nhận &amp; Lời chúc</span>
                  </button>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
