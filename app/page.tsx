import React, { Suspense } from "react";
import GraduationInvitationApp from "@/components/GraduationInvitationApp";

function InvitationLoadingFallback() {
  return (
    <div className="min-h-screen maritime-sky-bg nautical-grid flex items-center justify-center p-6">
      <div className="rounded-3xl bg-white/90 border border-[#0F294A]/15 px-8 py-6 text-center shadow-lg">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EA580C]">
          UTH • MARITIME TRANSPORT ECONOMICS
        </p>
        <p className="mt-2 font-display text-lg font-extrabold text-[#0F294A]">
          Đang chuẩn bị vé lên tàu...
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<InvitationLoadingFallback />}>
      <GraduationInvitationApp />
    </Suspense>
  );
}
