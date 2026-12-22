"use client";

import React, { useCallback, useEffect, useState } from "react";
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

interface RsvpModalProps {
  defaultGuestName: string;
}

export default function RsvpModal({ defaultGuestName }: RsvpModalProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customName, setCustomName] = useState<string | null>(null);
  const [status, setStatus] = useState<AttendanceStatus>("attending");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const loadWishes = useCallback(async () => {
    try {
      const response = await fetch("/api/wishes", { cache: "no-store" });
      const result = (await response.json()) as {
        wishes?: GuestWish[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error || "Không thể tải lời chúc.");
      }

      if (!Array.isArray(result.wishes)) {
        throw new Error("Dữ liệu lời chúc nhận được không hợp lệ.");
      }

      setWishes(result.wishes);
      setLoadError(null);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Không thể tải lời chúc lúc này. Vui lòng thử lại."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      void loadWishes();
    }, 0);
    const refreshInterval = window.setInterval(() => {
      void loadWishes();
    }, 15000);
    const handleFocus = () => void loadWishes();
    window.addEventListener("focus", handleFocus);

    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(refreshInterval);
      window.removeEventListener("focus", handleFocus);
    };
  }, [loadWishes]);

  const displayName = customName ?? defaultGuestName;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = displayName.trim() || "Bạn thân mến";
    const trimmedMessage =
      message.trim() ||
      (status === "attending"
        ? "Chúc mừng tốt nghiệp! Mình sẽ có mặt đúng giờ tại UTH nhé!"
        : "Chúc mừng tốt nghiệp! Có thể mình ghé trễ xíu nhưng nhất định sẽ tới chung vui!");

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          status,
          message: trimmedMessage,
        }),
      });
      const result = (await response.json()) as {
        wish?: GuestWish;
        error?: string;
      };

      if (!response.ok || !result.wish) {
        throw new Error(result.error || "Không thể gửi lời chúc.");
      }

      const newWish = result.wish;
      setWishes((currentWishes) => [
        newWish,
        ...currentWishes.filter((wish) => wish.id !== newWish.id),
      ]);
      setMessage("");
      setSubmittedNotice(true);
      fireMaritimeConfetti();

      setTimeout(() => {
        setSubmittedNotice(false);
        setIsModalOpen(false);
      }, 1100);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Không thể gửi lời chúc lúc này. Vui lòng thử lại."
      );
    } finally {
      setIsSubmitting(false);
    }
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
          <p className="mt-2 text-xs font-medium text-slate-500">
            Xác nhận tham dự và lời chúc sẽ hiển thị công khai cho mọi người
            trên link thiệp.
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

        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between gap-2 px-1">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0F294A] sm:text-xl">
              <span>Nhật ký hải trình</span>
              <span className="rounded-full bg-[#0F294A] px-2.5 py-0.5 font-mono text-xs text-[#F59E0B]">
                {wishes.length}
              </span>
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Lời chúc từ mọi người
            </span>
          </div>

          {loadError && (
            <div
              role="alert"
              className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <span>{loadError}</span>
              <button
                type="button"
                onClick={() => void loadWishes()}
                className="font-bold underline"
              >
                Thử tải lại
              </button>
            </div>
          )}

          {isLoading ? (
            <p className="rounded-2xl bg-white/80 p-6 text-center text-sm text-slate-600">
              Đang tải lời chúc...
            </p>
          ) : wishes.length === 0 ? (
            <p className="rounded-2xl bg-white/80 p-6 text-center text-sm text-slate-600">
              Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc nhé!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {wishes.map((wish, idx) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.05, 0.25) }}
                  className="flex flex-col justify-between rounded-2xl border border-[#0F294A]/12 bg-white/90 p-5 shadow-sm backdrop-blur"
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
          )}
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

                {submitError && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {submitError}
                  </p>
                )}

                {submittedNotice ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-center text-sm font-bold text-emerald-700">
                    Đã gửi thành công! Lời chúc đã được chia sẻ với mọi người.
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#EA580C] px-5 py-3.5 font-display text-sm sm:text-base font-extrabold text-white shadow-lg hover:brightness-105 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? "Đang gửi..."
                        : "Gửi xác nhận &amp; Lời chúc"}
                    </span>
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
