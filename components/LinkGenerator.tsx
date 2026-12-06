"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Copy, Check, X, Sparkles } from "lucide-react";
import { formatGuestName } from "@/lib/invitation";

interface LinkGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export default function LinkGenerator({
  isOpen,
  onClose,
  onOpen,
}: LinkGeneratorProps) {
  const [friendName, setFriendName] = useState("");
  const [copied, setCopied] = useState(false);

  const generatedUrl = useMemo(() => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://your-domain.vercel.app";
    const trimmed = friendName.trim();
    if (!trimmed) return origin;
    return `${origin}/?to=${encodeURIComponent(trimmed)}`;
  }, [friendName]);

  const previewHeading = formatGuestName(friendName);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
    } catch {
      const input = document.createElement("input");
      input.value = generatedUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {/* Subtle floating trigger in bottom-right corner */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Tạo link mời cá nhân hóa"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#0F294A]/95 backdrop-blur border border-[#BAE6FD]/35 px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_25px_rgba(15,41,74,0.35)] hover:bg-[#1E3A8A] transition cursor-pointer"
      >
        <Link2 className="w-4 h-4 text-[#F59E0B]" />
        <span className="hidden sm:inline">Tạo link mời riêng</span>
        <span className="sm:hidden">Link mời</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F294A]/60 backdrop-blur-sm p-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white border-2 border-[#0F294A]/15 shadow-2xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#0F294A] to-[#1E3A8A] px-6 py-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  <h3 className="font-display text-base sm:text-lg font-extrabold">
                    Tạo Link Mời Cá Nhân Hóa
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng trình tạo link"
                  className="rounded-full bg-white/10 p-1.5 hover:bg-white/20 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Nhập tên bạn bè để tạo link gửi qua Messenger hoặc Zalo. Khi
                  mở link, thiệp sẽ tự động hiển thị tên người nhận thật nổi bật!
                </p>

                <div>
                  <label
                    htmlFor="friend-name-input"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F294A] mb-1.5"
                  >
                    Tên bạn bè / Khách mời
                  </label>
                  <input
                    id="friend-name-input"
                    type="text"
                    value={friendName}
                    onChange={(e) => setFriendName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Văn A"
                    className="w-full rounded-xl border border-[#0F294A]/20 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F294A] focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30"
                  />
                </div>

                {/* Live Preview */}
                <div className="rounded-2xl bg-[#E0F2FE]/70 border border-[#0F294A]/10 p-3.5 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#1E3A8A]">
                    Xem trước lời mời trên thiệp
                  </p>
                  <p className="mt-1 font-display text-lg font-black text-[#0F294A]">
                    THÂN MỜI:{" "}
                    <span className="text-[#EA580C]">{previewHeading}</span>
                  </p>
                </div>

                {/* Generated URL box */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Đường dẫn chia sẻ
                  </p>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedUrl}
                      className="w-full bg-transparent font-mono text-xs text-[#0F294A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0F294A] px-3 py-2 text-xs font-bold text-white hover:bg-[#1E3A8A] transition cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Đã copy!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
