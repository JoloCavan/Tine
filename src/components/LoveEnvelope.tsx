"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { HeartShower } from "@/components/HeartShower";

type EnvelopeStage = "closed" | "opening" | "open";

export function LoveEnvelope() {
  const [stage, setStage] = useState<EnvelopeStage>("closed");
  const [showerActive, setShowerActive] = useState(false);
  const [showerId, setShowerId] = useState(0);
  const openTimerRef = useRef<number | null>(null);
  const showerTimerRef = useRef<number | null>(null);
  const envelopeButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const clearShowerTimer = useCallback(() => {
    if (showerTimerRef.current !== null) {
      window.clearTimeout(showerTimerRef.current);
      showerTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearOpenTimer();
      clearShowerTimer();
    };
  }, [clearOpenTimer, clearShowerTimer]);

  const handleOpen = useCallback(() => {
    if (stage !== "closed") return;
    setStage("opening");

    clearOpenTimer();
    openTimerRef.current = window.setTimeout(() => {
      setStage("open");
    }, 460);

    clearShowerTimer();
    setShowerId((prev) => prev + 1);
    setShowerActive(true);
    showerTimerRef.current = window.setTimeout(() => {
      setShowerActive(false);
    }, 6400);
  }, [stage, clearOpenTimer, clearShowerTimer]);

  const handleClose = useCallback(() => {
    clearOpenTimer();
    setStage("closed");
    window.requestAnimationFrame(() => {
      envelopeButtonRef.current?.focus();
    });
  }, [clearOpenTimer]);

  useEffect(() => {
    if (stage !== "open") return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, handleClose]);

  const isOpeningOrOpen = stage === "opening" || stage === "open";
  const isModalVisible = stage === "open";

  return (
    <>
      <HeartShower active={showerActive} showerId={showerId} />
      <div className="relative z-20 flex flex-col items-center justify-center px-4">
        {/* Static soft warm crimson halo behind the centerpiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[280px] w-[360px] rounded-full bg-[#D9294B]/18 blur-2xl sm:h-[380px] sm:w-[520px] md:h-[440px] md:w-[640px] lg:h-[480px] lg:w-[700px]"
        />

        <div className={stage === "closed" ? "animate-float-gentle" : ""}>
          <button
            ref={envelopeButtonRef}
            type="button"
            onClick={handleOpen}
            disabled={stage !== "closed"}
            aria-label="Open sealed love letter"
            aria-expanded={isOpeningOrOpen}
            className={`group relative flex flex-col items-center rounded-md focus-visible:ring-2 focus-visible:ring-[#F5D6A1] focus-visible:ring-offset-4 focus-visible:ring-offset-[#9F182F] focus-visible:outline-none ${
              stage === "closed"
                ? "cursor-pointer transition-transform duration-400 ease-out hover:-translate-y-2 hover:scale-[1.025] active:scale-[0.99]"
                : "cursor-default"
            }`}
            style={{ willChange: "transform" }}
          >
            {/* Clean Off-White/Cream Envelope with GPU-only 3D transitions */}
            <div
              className="relative h-[214px] w-[326px] rounded-[5px] shadow-[0_28px_65px_-10px_rgba(32,2,8,0.65),0_12px_26px_-8px_rgba(38,3,10,0.42)] sm:h-[296px] sm:w-[450px] md:h-[354px] md:w-[540px] lg:h-[404px] lg:w-[616px]"
              style={{ perspective: "1400px" }}
            >
              {/* Envelope inner lining & back paper */}
              <div className="absolute inset-0 overflow-hidden rounded-[5px] bg-[#F5EAD8]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(165deg, #7B0C20 0%, #A41530 52%, #BD1E3D 100%)",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 28%, rgba(255,232,236,0.4), transparent 66%)",
                  }}
                />
              </div>

              {/* Letter sheet sliding out during opening */}
              <div
                aria-hidden="true"
                className={`absolute top-4 right-5 left-5 z-20 h-[82%] rounded-[4px] border border-[#E3CEAE] bg-[#FFFBF4] p-5 shadow-[0_10px_28px_rgba(45,4,14,0.2)] transition-[transform,opacity] duration-450 ease-out sm:top-5 sm:right-7 sm:left-7 sm:p-8 ${
                  isOpeningOrOpen
                    ? "-translate-y-24 opacity-100 sm:-translate-y-32 md:-translate-y-36"
                    : "translate-y-3 opacity-95"
                }`}
                style={{ willChange: "transform, opacity" }}
              >
                <div className="flex h-full flex-col items-center justify-start border border-[#E5C58E]/45 px-6 pt-5 sm:pt-8">
                  <span className="font-display text-xs tracking-[0.26em] text-[#9F1933]/85 uppercase sm:text-sm">
                    For My Love
                  </span>
                  <div className="mt-3 h-px w-20 bg-[#D8B274]/65 sm:w-28" />
                  <div className="mt-5 w-full max-w-[260px] space-y-2.5 sm:max-w-[340px] sm:space-y-3">
                    <div className="h-2 w-full rounded-full bg-[#EBD9C1]/85" />
                    <div className="h-2 w-5/6 rounded-full bg-[#EBD9C1]/70" />
                    <div className="h-2 w-4/6 rounded-full bg-[#EBD9C1]/60" />
                  </div>
                </div>
              </div>

              {/* Front envelope pocket: pure vector gradients + static shadow wedges (zero SVG filter passes) */}
              <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[5px]">
                <svg
                  viewBox="0 0 616 404"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <defs>
                    <linearGradient id="env-left-clean" x1="0%" y1="0%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#FCF6EA" />
                      <stop offset="76%" stopColor="#F4E8D6" />
                      <stop offset="100%" stopColor="#E6D5BC" />
                    </linearGradient>

                    <linearGradient id="env-right-clean" x1="100%" y1="0%" x2="0%" y2="50%">
                      <stop offset="0%" stopColor="#FAF2E4" />
                      <stop offset="76%" stopColor="#F1E4CF" />
                      <stop offset="100%" stopColor="#E3D0B5" />
                    </linearGradient>

                    <linearGradient id="env-bottom-clean" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#FBF3E5" />
                      <stop offset="52%" stopColor="#F5E9D6" />
                      <stop offset="100%" stopColor="#EAD8BE" />
                    </linearGradient>
                  </defs>

                  {/* Left folded flap */}
                  <polygon
                    points="0,0 318,210 0,404"
                    fill="url(#env-left-clean)"
                  />
                  {/* Right folded flap */}
                  <polygon
                    points="616,0 298,210 616,404"
                    fill="url(#env-right-clean)"
                  />

                  {/* Soft crease shadow under bottom flap (replaces feDropShadow for 60fps) */}
                  <polygon
                    points="0,404 308,187 616,404"
                    fill="#5C3621"
                    fillOpacity="0.09"
                  />
                  <polygon
                    points="0,404 308,192 616,404"
                    fill="#5C3621"
                    fillOpacity="0.08"
                  />

                  {/* Bottom folded flap meeting at center */}
                  <polygon
                    points="0,404 308,196 616,404"
                    fill="url(#env-bottom-clean)"
                  />

                  {/* Soft fold seam highlights */}
                  <polyline
                    points="2,402 308,196 614,402"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeOpacity="0.82"
                    strokeWidth="1.4"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="308"
                    y2="206"
                    stroke="#B8936A"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <line
                    x1="616"
                    y1="0"
                    x2="308"
                    y2="206"
                    stroke="#B8936A"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                </svg>

                {/* Cast shadow triangle from closed top flap (fades out cleanly on open) */}
                <svg
                  viewBox="0 0 616 244"
                  preserveAspectRatio="none"
                  className={`pointer-events-none absolute top-0 right-0 left-0 h-[60.5%] w-full transition-opacity duration-250 ${
                    isOpeningOrOpen ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <path
                    d="M0,4 L616,4 L318,228 Q308,236 298,228 Z"
                    fill="#481812"
                    fillOpacity="0.11"
                  />
                </svg>

                {/* Lightweight cached cotton-paper texture & edge vignette */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[5px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(120, 75, 45, 0.03) 1px, transparent 0)",
                    backgroundSize: "5px 5px",
                    boxShadow:
                      "inset 0 0 18px rgba(105, 62, 36, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
                  }}
                />
              </div>

              {/* Hinged 3D top triangular flap (pure GPU transform, zero filter) */}
              <div
                className={`pointer-events-none absolute top-0 right-0 left-0 h-[57%] origin-top transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpeningOrOpen ? "z-10" : "z-40"
                }`}
                style={{
                  transform: isOpeningOrOpen
                    ? "rotateX(176deg)"
                    : "rotateX(0deg)",
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                <svg
                  viewBox="0 0 616 230"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <defs>
                    <linearGradient id="env-top-clean" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#FFFCF6" />
                      <stop offset="68%" stopColor="#F7ECDA" />
                      <stop offset="100%" stopColor="#ECE0CA" />
                    </linearGradient>
                  </defs>
                  {/* Clean crisp triangular top flap */}
                  <path
                    d="M0,4 Q0,0 5,0 L611,0 Q616,0 616,4 L318,214 Q308,221 298,214 Z"
                    fill="url(#env-top-clean)"
                  />
                  {/* Top paper crease highlight */}
                  <line
                    x1="4"
                    y1="1.5"
                    x2="612"
                    y2="1.5"
                    stroke="#FFFFFF"
                    strokeOpacity="0.9"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Glossy Red Wax Heart Seal with pre-rendered SVG shadow (no CSS drop-shadow filter) */}
              <div
                className={`pointer-events-none absolute top-[52%] left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-[transform,opacity] duration-300 ease-out ${
                  isOpeningOrOpen
                    ? "scale-120 opacity-0"
                    : "scale-100 opacity-100 group-hover:scale-108 group-hover:-rotate-3"
                }`}
                style={{ willChange: "transform, opacity" }}
              >
                <div className="relative flex h-16 w-16 items-center justify-center sm:h-22 sm:w-22 md:h-25 md:w-25 lg:h-[108px] lg:w-[108px]">
                  <svg viewBox="0 0 132 132" className="h-full w-full">
                    <defs>
                      <radialGradient id="wax-shadow-soft" cx="50%" cy="50%" r="50%">
                        <stop offset="55%" stopColor="#32030A" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#32030A" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="wax-outer-3d" cx="35%" cy="28%" r="72%">
                        <stop offset="0%" stopColor="#DC2E43" />
                        <stop offset="48%" stopColor="#AE1626" />
                        <stop offset="84%" stopColor="#7C0B17" />
                        <stop offset="100%" stopColor="#4F050D" />
                      </radialGradient>
                      <radialGradient id="wax-inner-well" cx="55%" cy="58%" r="65%">
                        <stop offset="0%" stopColor="#B8192A" />
                        <stop offset="68%" stopColor="#890D1A" />
                        <stop offset="100%" stopColor="#58060F" />
                      </radialGradient>
                      <linearGradient id="wax-heart-relief" x1="25%" y1="15%" x2="75%" y2="88%">
                        <stop offset="0%" stopColor="#EC5567" />
                        <stop offset="42%" stopColor="#C11A2C" />
                        <stop offset="100%" stopColor="#6D0813" />
                      </linearGradient>
                    </defs>

                    {/* Static soft shadow under wax seal */}
                    <circle cx="67" cy="71" r="61" fill="url(#wax-shadow-soft)" />

                    <g transform="translate(6, 6)">
                      {/* Organic melted wax pooling rim */}
                      <path
                        d="M60,7 C68,6 76,10 84,12 C94,15 101,23 105,33 C110,41 113,50 111,60 C113,70 108,80 102,88 C96,97 87,104 77,108 C68,113 59,114 49,111 C39,111 29,105 22,96 C14,88 9,78 10,67 C6,57 8,46 14,36 C17,26 25,17 35,13 C43,8 51,7 60,7 Z"
                        fill="url(#wax-outer-3d)"
                      />

                      {/* Glossy wax highlights */}
                      <path
                        d="M22,42 C26,24 43,13 63,13 C74,13 84,17 91,23"
                        fill="none"
                        stroke="#FF9CA6"
                        strokeOpacity="0.48"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M17,62 C17,76 25,89 37,96"
                        fill="none"
                        stroke="#FF8D98"
                        strokeOpacity="0.22"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      {/* Recessed circular stamp rim */}
                      <circle
                        cx="60"
                        cy="60"
                        r="36.5"
                        fill="url(#wax-inner-well)"
                        stroke="#4D050C"
                        strokeWidth="2.8"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="35"
                        fill="none"
                        stroke="#E96D7B"
                        strokeOpacity="0.34"
                        strokeWidth="1.1"
                      />

                      {/* Subtle cast shadow beneath embossed heart */}
                      <path
                        d="M61.5,80 C61.5,80 38,65.5 38,50.5 C38,43.2 43.8,37.8 50.6,37.8 C55.3,37.8 59.3,40.4 61.5,44.2 C63.7,40.4 67.7,37.8 72.4,37.8 C79.2,37.8 85,43.2 85,50.5 C85,65.5 61.5,80 61.5,80 Z"
                        fill="#3D0308"
                        opacity="0.62"
                      />

                      {/* Raised embossed red wax heart */}
                      <path
                        d="M60,78 C60,78 36.5,63.5 36.5,48.5 C36.5,41.2 42.3,35.8 49.1,35.8 C53.8,35.8 57.8,38.4 60,42.2 C62.2,38.4 66.2,35.8 70.9,35.8 C77.7,35.8 83.5,41.2 83.5,48.5 C83.5,63.5 60,78 60,78 Z"
                        fill="url(#wax-heart-relief)"
                        stroke="#630711"
                        strokeWidth="1"
                      />
                      <path
                        d="M41.5,49 C41.5,44 45.2,39.8 49.8,39.8 C52.6,39.8 55,41.2 56.8,43"
                        fill="none"
                        stroke="#FFB0B9"
                        strokeOpacity="0.62"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Delicate handwritten 'Tap to open' centered underneath */}
            <span
              className={`font-script mt-5 text-xl tracking-wide text-[#FFF4EA]/95 drop-shadow-[0_2px_6px_rgba(32,2,8,0.55)] transition-[transform,opacity] duration-300 sm:mt-6 sm:text-2xl ${
                isOpeningOrOpen
                  ? "translate-y-1 opacity-0"
                  : "opacity-90 group-hover:scale-105 group-hover:text-white group-hover:opacity-100"
              }`}
            >
              Tap to open
            </span>
          </button>
        </div>
      </div>

      {/* Romantic Love Letter Modal (GPU-only backdrop opacity + card transform/opacity) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="love-letter-heading"
        aria-hidden={!isModalVisible}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-350 sm:p-6 ${
          isModalVisible
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Clean semi-opaque velvet crimson backdrop (no live backdrop-blur over animations) */}
        <div
          onClick={handleClose}
          className="absolute inset-0 bg-[#2C030B]/76"
        />

        {/* Letter Card */}
        <article
          className={`relative z-10 max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#DFBE87]/80 bg-[#FFFBF4] p-3 shadow-[0_28px_80px_rgba(24,2,7,0.65)] transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-4 ${
            isModalVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-6 scale-95 opacity-0"
          }`}
          style={{ willChange: "transform, opacity" }}
        >
          {/* Inner double-hairline stationery border */}
          <div className="relative rounded-xl border border-[#CFA563]/45 px-6 py-8 sm:px-10 sm:py-10">
            {/* Close icon button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close love letter"
              className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CFA563]/45 bg-[#FFF7EA] text-[#8E1128] transition-colors duration-200 hover:border-[#B81D38] hover:bg-[#B81D38] hover:text-[#FFFBF4] focus-visible:ring-2 focus-visible:ring-[#B81D38] focus-visible:outline-none"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            {/* Top decorative heart & flourish */}
            <div className="mb-5 flex flex-col items-center">
              <div className="flex items-center gap-3 text-[#B81D38]">
                <span className="h-px w-10 bg-[#CFA563]/65" />
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="h-px w-10 bg-[#CFA563]/65" />
              </div>
              <p className="mt-2 text-xs tracking-[0.26em] text-[#8F6532] uppercase">
                A Note From My Heart
              </p>
            </div>

            {/* Letter salutation and body */}
            <h2
              id="love-letter-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#8A0D25] sm:text-3xl"
            >
              Happy first monthsary to us, my love,
            </h2>

            <div className="mt-5 space-y-4 font-serif text-[15.5px] leading-relaxed text-[#3E2429] sm:text-base sm:leading-7">
              <p>
                Thank you so much that I met you in this life. Looking back at
                how we started and where we are today, I still catch myself
                smiling at how naturally everything fell into place with you.
                You bring a kind of peace and warmth into my days that I never
                knew I was missing, and I will always cherish you and the love
                that you&apos;re giving to me.
              </p>
              <p>
                I&apos;m also so thankful for spoiling me even though I&apos;m
                not asking you to. From the little things you remember about me
                to the random moments you go out of your way just to make me
                smile, every single gesture means the world to me. It reminds me
                every day how lucky I am to be cared for so genuinely. Truly, I
                didn&apos;t know what I did to deserve someone like you or the
                love that you&apos;re giving to me.
              </p>
              <p>
                Even though it has only been a month, you&apos;ve already become
                my favorite part of every day—my safe space, my biggest comfort,
                and the person I always look forward to talking to and laughing
                with. I promise to keep choosing you, appreciating you, and
                giving you the same warmth and care you so freely give to me.
              </p>
              <p>
                Thank you for making our first month unforgettable. I can&apos;t
                wait to grow closer, make more memories, and celebrate so many
                more months and years by your side.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-7 border-t border-[#E6CBA0]/60 pt-5">
              <p className="font-display text-xl font-medium text-[#9E122C]">
                I love you so much, today and always.
              </p>
            </div>

            {/* Bottom Close Button */}
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-full bg-[#B81D38] px-7 py-2.5 text-sm font-medium tracking-wide text-[#FFFBF4] shadow-md transition-colors duration-200 hover:bg-[#9E152E] focus-visible:ring-2 focus-visible:ring-[#B81D38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF4] focus-visible:outline-none active:scale-98"
              >
                Close Letter
              </button>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
