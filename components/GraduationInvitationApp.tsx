"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { extractRawGuestName, formatGuestName } from "@/lib/invitation";
import BoardingPassIntro from "./BoardingPassIntro";
import ScrollVoyageBar from "./ScrollVoyageBar";
import HeroSection from "./HeroSection";
import CountdownTimer from "./CountdownTimer";
import TimelineSection from "./TimelineSection";
import LocationCard from "./LocationCard";
import RsvpModal from "./RsvpModal";
import LinkGenerator from "./LinkGenerator";
import OceanFooter from "./OceanFooter";

export default function GraduationInvitationApp() {
  const searchParams = useSearchParams();
  const toParam = searchParams.get("to");

  const guestName = formatGuestName(toParam);
  const rawGuestName = extractRawGuestName(toParam);

  const [isOpened, setIsOpened] = useState(false);
  const [isLinkGenOpen, setIsLinkGenOpen] = useState(false);

  return (
    <div className="relative min-h-screen maritime-sky-bg nautical-grid">
      <AnimatePresence mode="wait">
        {!isOpened && (
          <BoardingPassIntro
            key="boarding-pass-intro"
            guestName={guestName}
            onOpen={() => setIsOpened(true)}
          />
        )}
      </AnimatePresence>

      {isOpened && <ScrollVoyageBar />}

      <main className={isOpened ? "opacity-100" : "opacity-0 pointer-events-none h-screen overflow-hidden"}>
        <HeroSection
          guestName={guestName}
          onOpenLinkGenerator={() => setIsLinkGenOpen(true)}
          onReplayIntro={() => setIsOpened(false)}
        />
        <CountdownTimer />
        <TimelineSection />
        <LocationCard />
        <RsvpModal defaultGuestName={rawGuestName} />
        <OceanFooter />
      </main>

      {isOpened && (
        <LinkGenerator
          isOpen={isLinkGenOpen}
          onOpen={() => setIsLinkGenOpen(true)}
          onClose={() => setIsLinkGenOpen(false)}
        />
      )}
    </div>
  );
}
