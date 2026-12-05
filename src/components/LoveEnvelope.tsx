"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type EnvelopeStage = "closed" | "opening" | "open";

export function LoveEnvelope() {
  const [stage, setStage] = useState<EnvelopeStage>("closed");
  const openTimerRef = useRef<number | null>(null);
  const envelopeButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const handleOpen = useCallback(() => {
    if (stage !== "closed") return;
    setStage("opening");
    clearTimers();
    openTimerRef.current = window.setTimeout(() => {
      setStage("open");
    }, 640);
  }, [stage, clearTimers]);

  const handleClose = useCallback(() => {
    clearTimers();
    setStage("closed");
    window.requestAnimationFrame(() => {
      envelopeButtonRef.current?.focus();
    });
  }, [clearTimers]);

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
      <div className="relative z-20 flex flex-col items-center justify-center px-4">
        {/* Soft warm ambient glow behind the enlarged envelope */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute h-[280px] w-[360px] rounded-full bg-[#FFB4C4]/22 blur-3xl transition-all duration-500 sm:h-[380px] sm:w-[520px] md:h-[440px] md:w-[640px] lg:h-[490px] lg:w-[720px] ${
            isOpeningOrOpen ? "scale-105 opacity-90" : "opacity-70"
          }`}
        />

        <div className={stage === "closed" ? "animate-float-gentle" : ""}>
          <button
            ref={envelopeButtonRef}
            type="button"
            onClick={handleOpen}
            disabled={stage !== "closed"}
            aria-label="Open sealed love letter"
            aria-expanded={isOpeningOrOpen}
            className={`group relative flex flex-col items-center rounded-2xl focus-visible:ring-2 focus-visible:ring-[#F5D6A1] focus-visible:ring-offset-4 focus-visible:ring-offset-[#9F182F] focus-visible:outline-none ${
              stage === "closed"
                ? "cursor-pointer transition-transform duration-500 ease-out hover:-translate-y-2.5 hover:scale-[1.025] active:scale-[0.99]"
                : "cursor-default"
            }`}
          >
            {/* Enlarged Envelope Container (~double previous size on desktop) */}
            <div
              className="relative h-[214px] w-[326px] rounded-2xl shadow-[0_34px_90px_-10px_rgba(36,2,9,0.7),0_16px_38px_-10px_rgba(45,4,13,0.48)] transition-shadow duration-500 group-hover:shadow-[0_44px_110px_-8px_rgba(36,2,9,0.8),0_22px_48px_-10px_rgba(45,4,13,0.55)] sm:h-[302px] sm:w-[460px] md:h-[368px] md:w-[560px] lg:h-[420px] lg:w-[640px]"
              style={{ perspective: "1500px" }}
            >
              {/* Envelope back base & deep crimson satin lining */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#DEC094]/80 bg-[#F7ECDC]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(165deg, #7C0D22 0%, #A91732 48%, #C42246 100%)",
                  }}
                />
                {/* Subtle satin highlight & gold foil inner rim */}
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#EBC98C]/35" />
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 25%, rgba(255,230,235,0.45), transparent 65%)",
                  }}
                />
              </div>

              {/* Letter sheet peeking out from inside the pocket during opening */}
              <div
                aria-hidden="true"
                className={`absolute top-4 right-5 left-5 z-20 h-[82%] rounded-xl border border-[#DFBE87]/85 bg-[#FFFBF4] p-5 shadow-[0_10px_30px_rgba(45,4,14,0.22)] transition-all duration-500 ease-out sm:top-5 sm:right-8 sm:left-8 sm:p-8 ${
                  isOpeningOrOpen
                    ? "-translate-y-24 opacity-100 sm:-translate-y-32 md:-translate-y-38"
                    : "translate-y-3 opacity-95"
                }`}
              >
                <div className="flex h-full flex-col items-center justify-start border border-[#E5C58E]/50 px-6 pt-5 sm:pt-8">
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

              {/* Front envelope pocket with cotton paper texture, 3D creases & fold shadows */}
              <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl">
                <svg
                  viewBox="0 0 640 420"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <defs>
                    {/* Fine organic cotton-rag paper texture */}
                    <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.85"
                        numOctaves="3"
                        seed="7"
                        result="noise"
                      />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.22  0 0 0 0.09 0"
                        in="noise"
                        result="tintedNoise"
                      />
                      <feComposite in="tintedNoise" in2="SourceGraphic" operator="atop" />
                    </filter>

                    <linearGradient id="env-left-3d" x1="0%" y1="0%" x2="100%" y2="55%">
                      <stop offset="0%" stopColor="#FAF1E4" />
                      <stop offset="72%" stopColor="#EFE0CB" />
                      <stop offset="100%" stopColor="#E1CBB0" />
                    </linearGradient>

                    <linearGradient id="env-right-3d" x1="100%" y1="0%" x2="0%" y2="55%">
                      <stop offset="0%" stopColor="#F6EBDC" />
                      <stop offset="72%" stopColor="#EBDAC3" />
                      <stop offset="100%" stopColor="#DDC5A8" />
                    </linearGradient>

                    <linearGradient id="env-bottom-3d" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#FFF8EE" />
                      <stop offset="48%" stopColor="#F7EBDA" />
                      <stop offset="100%" stopColor="#EAD7BE" />
                    </linearGradient>

                    <filter
                      id="bottom-flap-shadow"
                      x="-10%"
                      y="-15%"
                      width="120%"
                      height="130%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="-4"
                        stdDeviation="6"
                        floodColor="#58301B"
                        floodOpacity="0.18"
                      />
                    </filter>
                  </defs>

                  {/* Left triangular flap */}
                  <polygon
                    points="0,0 330,218 0,420"
                    fill="url(#env-left-3d)"
                    stroke="#D2B48F"
                    strokeWidth="1.2"
                  />
                  {/* Right triangular flap */}
                  <polygon
                    points="640,0 310,218 640,420"
                    fill="url(#env-right-3d)"
                    stroke="#D2B48F"
                    strokeWidth="1.2"
                  />

                  {/* Bottom folded flap casting soft shadow over side flaps */}
                  <g filter="url(#bottom-flap-shadow)">
                    <polygon
                      points="0,420 320,188 640,420"
                      fill="url(#env-bottom-3d)"
                      stroke="#CCA97E"
                      strokeWidth="1.4"
                    />
                  </g>

                  {/* Crisp paper edge highlight along bottom fold */}
                  <polyline
                    points="6,416 320,190 634,416"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeOpacity="0.75"
                    strokeWidth="1.4"
                  />
                  {/* Delicate gold-foil inlay line inside bottom flap */}
                  <polyline
                    points="26,408 320,202 614,408"
                    fill="none"
                    stroke="#C89B54"
                    strokeOpacity="0.42"
                    strokeWidth="1.1"
                  />

                  {/* Subtle cotton paper grain across pocket */}
                  <rect
                    width="640"
                    height="420"
                    fill="transparent"
                    filter="url(#paper-grain)"
                  />
                </svg>

                {/* Natural soft inner border vignette on the envelope */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow:
                      "inset 0 0 26px rgba(105, 58, 32, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
                  }}
                />
              </div>

              {/* Hinged 3D top triangular flap */}
              <div
                className={`pointer-events-none absolute top-0 right-0 left-0 h-[61.5%] origin-top transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpeningOrOpen ? "z-10" : "z-40"
                }`}
                style={{
                  transform: isOpeningOrOpen ? "rotateX(176deg)" : "rotateX(0deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                <svg
                  viewBox="0 0 640 262"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_14px_22px_rgba(48,4,14,0.32)]"
                >
                  <defs>
                    <linearGradient id="env-top-flap-3d" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#FFFDF8" />
                      <stop offset="55%" stopColor="#F8EFE0" />
                      <stop offset="100%" stopColor="#EBDBC4" />
                    </linearGradient>
                    <filter id="flap-paper-grain" x="0%" y="0%" width="100%" height="100%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.85"
                        numOctaves="3"
                        seed="11"
                        result="noise"
                      />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.22  0 0 0 0.08 0"
                        in="noise"
                        result="tintedNoise"
                      />
                      <feComposite in="tintedNoise" in2="SourceGraphic" operator="atop" />
                    </filter>
                  </defs>
                  {/* Top flap shape */}
                  <path
                    d="M0,10 Q0,0 12,0 L628,0 Q640,0 640,10 L338,236 Q320,248 302,236 Z"
                    fill="url(#env-top-flap-3d)"
                    stroke="#CCA97E"
                    strokeWidth="1.5"
                  />
                  {/* Paper grain overlay */}
                  <path
                    d="M0,10 Q0,0 12,0 L628,0 Q640,0 640,10 L338,236 Q320,248 302,236 Z"
                    fill="transparent"
                    filter="url(#flap-paper-grain)"
                  />
                  {/* Crisp top crease highlight */}
                  <line
                    x1="12"
                    y1="2"
                    x2="628"
                    y2="2"
                    stroke="#FFFFFF"
                    strokeOpacity="0.85"
                    strokeWidth="1.6"
                  />
                  {/* Delicate inner gold trim */}
                  <path
                    d="M28,12 L320,224 L612,12"
                    fill="none"
                    stroke="#C89B54"
                    strokeOpacity="0.42"
                    strokeWidth="1.1"
                  />
                </svg>
              </div>

              {/* Enlarged 3D Red Wax Heart Seal */}
              <div
                className={`pointer-events-none absolute top-[55.5%] left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-400 ease-out ${
                  isOpeningOrOpen
                    ? "scale-125 opacity-0"
                    : "scale-100 opacity-100 group-hover:scale-110 group-hover:-rotate-3"
                }`}
              >
                <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full drop-shadow-[0_12px_20px_rgba(38,2,10,0.52)]"
                  >
                    <defs>
                      {/* Outer melted wax rim gradient */}
                      <radialGradient id="wax-outer-3d" cx="34%" cy="28%" r="72%">
                        <stop offset="0%" stopColor="#E33355" />
                        <stop offset="48%" stopColor="#AC122E" />
                        <stop offset="84%" stopColor="#75091D" />
                        <stop offset="100%" stopColor="#4A0411" />
                      </radialGradient>
                      {/* Recessed stamp well gradient */}
                      <radialGradient id="wax-inner-well" cx="55%" cy="58%" r="65%">
                        <stop offset="0%" stopColor="#BA1635" />
                        <stop offset="65%" stopColor="#880C23" />
                        <stop offset="100%" stopColor="#560414" />
                      </radialGradient>
                      {/* Raised sculpted wax heart */}
                      <linearGradient id="wax-heart-relief" x1="25%" y1="15%" x2="75%" y2="88%">
                        <stop offset="0%" stopColor="#F36882" />
                        <stop offset="42%" stopColor="#C81C3E" />
                        <stop offset="100%" stopColor="#6D071B" />
                      </linearGradient>
                    </defs>

                    {/* Organic melted wax silhouette */}
                    <path
                      d="M60,5 C69,4 78,9 86,12 C96,15 103,23 107,33 C112,41 115,50 113,60 C115,71 110,81 104,90 C98,99 89,106 78,110 C69,115 59,116 49,113 C38,113 28,107 20,98 C12,90 7,79 8,67 C4,57 6,46 12,36 C15,25 24,16 34,12 C42,7 51,5 60,5 Z"
                      fill="url(#wax-outer-3d)"
                    />

                    {/* Glossy wax pooling highlight along upper-left rim */}
                    <path
                      d="M20,42 C24,23 42,11 63,11 C74,11 85,15 92,22"
                      fill="none"
                      stroke="#FF9BAE"
                      strokeOpacity="0.48"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15,62 C15,76 23,90 36,98"
                      fill="none"
                      stroke="#FF8BA0"
                      strokeOpacity="0.24"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Recessed circular stamp groove */}
                    <circle
                      cx="60"
                      cy="60"
                      r="39"
                      fill="url(#wax-inner-well)"
                      stroke="#470310"
                      strokeWidth="3"
                    />
                    {/* Inner rim highlight opposite light source */}
                    <circle
                      cx="60"
                      cy="60"
                      r="37.5"
                      fill="none"
                      stroke="#E96D85"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />

                    {/* Subtle shadow beneath embossed wax heart */}
                    <path
                      d="M62,82 C62,82 37,66.5 37,50.5 C37,42.8 43,37 50.2,37 C55.2,37 59.5,39.8 62,43.8 C64.5,39.8 68.8,37 73.8,37 C81,37 87,42.8 87,50.5 C87,66.5 62,82 62,82 Z"
                      fill="#3B020C"
                      opacity="0.65"
                    />

                    {/* Raised 3D red wax heart */}
                    <path
                      d="M60,80 C60,80 35,64.5 35,48.5 C35,40.8 41,35 48.2,35 C53.2,35 57.5,37.8 60,41.8 C62.5,37.8 66.8,35 71.8,35 C79,35 85,40.8 85,48.5 C85,64.5 60,80 60,80 Z"
                      fill="url(#wax-heart-relief)"
                      stroke="#630617"
                      strokeWidth="1"
                    />
                    {/* Specular sheen on the raised heart */}
                    <path
                      d="M40,49 C40,43.5 44,39 49,39 C52,39 54.5,40.5 56.5,42.5"
                      fill="none"
                      stroke="#FFB2C0"
                      strokeOpacity="0.65"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Centered 'Tap to open' label underneath */}
            <span
              className={`mt-6 inline-flex items-center gap-2 rounded-full border border-[#F5D6A1]/40 bg-[#5C0717]/48 px-5 py-2 font-serif text-sm tracking-[0.14em] text-[#FFF4E6] shadow-md backdrop-blur-xs transition-all duration-300 sm:mt-8 sm:px-6 sm:text-base ${
                isOpeningOrOpen
                  ? "translate-y-1 opacity-0"
                  : "opacity-90 group-hover:border-[#F5D6A1]/75 group-hover:bg-[#5C0717]/70 group-hover:opacity-100"
              }`}
            >
              Tap to open
            </span>
          </button>
        </div>
      </div>

      {/* Romantic Love Letter Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="love-letter-heading"
        aria-hidden={!isModalVisible}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 sm:p-6 ${
          isModalVisible
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Dimmed crimson backdrop */}
        <div
          onClick={handleClose}
          className="absolute inset-0 bg-[#3B0410]/68 backdrop-blur-sm transition-opacity duration-500"
        />

        {/* Letter Card */}
        <article
          className={`relative z-10 max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#DFBE87]/80 bg-[#FFFBF4] p-3 shadow-[0_30px_90px_rgba(32,2,9,0.65)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-4 ${
            isModalVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-8 scale-95 opacity-0"
          }`}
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
                className="cursor-pointer rounded-full bg-[#B81D38] px-7 py-2.5 text-sm font-medium tracking-wide text-[#FFFBF4] shadow-md transition-all duration-200 hover:bg-[#9E152E] hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#B81D38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF4] focus-visible:outline-none active:scale-98"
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
