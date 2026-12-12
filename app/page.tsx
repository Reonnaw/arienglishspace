"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spark from "@/components/spark";

const STARS = [
  { top: "8%", left: "12%", delay: "0s", size: 3 },
  { top: "15%", left: "82%", delay: "0.6s", size: 2 },
  { top: "24%", left: "45%", delay: "1.1s", size: 2 },
  { top: "32%", left: "8%", delay: "1.6s", size: 3 },
  { top: "40%", left: "92%", delay: "0.3s", size: 2 },
  { top: "58%", left: "6%", delay: "0.9s", size: 2 },
  { top: "68%", left: "88%", delay: "1.4s", size: 3 },
  { top: "80%", left: "20%", delay: "0.2s", size: 2 },
  { top: "86%", left: "70%", delay: "1.8s", size: 2 },
  { top: "5%", left: "60%", delay: "1.0s", size: 2 },
];

type Orb = {
  id: string;
  label: string;
  icon: string;
  preview: string;
  href: string;
};

const ORBS: Orb[] = [
  {
    id: "modules",
    label: "Modules",
    icon: "/modules.svg",
    preview: "Explore Basic to Upper-Intermediate modules.",
    href: "/modules",
  },
  {
    id: "classes",
    label: "Live Classes",
    icon: "/classes.svg",
    preview: "See Today's Classes at the Spaceport.",
    href: "/classes",
  },
  {
    id: "missions",
    label: "Missions",
    icon: "/mission.svg",
    preview: "Track your Galactic Goals & badges.",
    href: "/mission",
  },
  {
    id: "tests",
    label: "Tests",
    icon: "/tests.svg",
    preview: "Find your level with a 5-minute test.",
    href: "/placement",
  },
];

export default function Launchpad() {
  const router = useRouter();
  const [hoveredOrb, setHoveredOrb] = useState<string | null>(null);
  const [launchHover, setLaunchHover] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const activePreview = ORBS.find((o) => o.id === hoveredOrb)?.preview;

  function goTo(href: string) {
    if (transitioning) return;
    setTransitioning(true);
    // proxy.ts sends visitors with this cookie from / straight to /home.
    document.cookie = `seen_launch=1; max-age=${60 * 60 * 24 * 365}; path=/`;
    setTimeout(() => router.push(href), 550);
  }

  return (
    <div className="cosmic-bg animate-cosmic-drift relative min-h-screen overflow-hidden">
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-spark-pulse"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center px-4 py-14 text-center">
        <div className="animate-logo-zoom relative flex items-center justify-center">
          <Spark
            size={34}
            className="animate-drift-in absolute -left-8 -top-3 animate-spark-pulse [animation-delay:900ms] [--drift-x:-24px] [--drift-y:-16px]"
          />
          <h1 className="text-groovy text-7xl sm:text-8xl">Ari</h1>
          <Spark
            size={26}
            className="animate-drift-in absolute -right-7 bottom-0 animate-spark-pulse [animation-delay:1100ms] [--drift-x:24px] [--drift-y:16px]"
          />
        </div>
        <p className="mt-1 text-sm font-bold tracking-[0.3em] text-white/90">
          ENGLISH SPACE
        </p>

        <p className="animate-fade-in-slow [animation-delay:700ms] mt-8 max-w-md text-lg font-semibold text-white/95">
          Welcome to English Space. Are you ready for your journey?
        </p>

        <div className="animate-fade-in-slow [animation-delay:1200ms] relative mt-14 h-[340px] w-[340px] sm:h-[400px] sm:w-[400px]">
          <div
            className={`absolute inset-0 ${
              launchHover ? "animate-orbit-fast" : "animate-orbit"
            }`}
          >
            {ORBS.map((orb, i) => {
              const angle = (360 / ORBS.length) * i;
              const radius = 150;
              return (
                <div
                  key={orb.id}
                  className="absolute left-1/2 top-1/2 h-0 w-0"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <div
                    className={`relative ${launchHover ? "animate-orbit-reverse-fast" : "animate-orbit-reverse"}`}
                  >
                    <button
                      onMouseEnter={() => setHoveredOrb(orb.id)}
                      onMouseLeave={() => setHoveredOrb((v) => (v === orb.id ? null : v))}
                      onClick={() => goTo(orb.href)}
                      className={`retro-3d flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-primary bg-white text-2xl transition-transform duration-200 ${
                        hoveredOrb === orb.id ? "scale-125" : "scale-100"
                      }`}
                      aria-label={orb.label}
                    >
                      <Image
                        src={orb.icon}
                        alt={orb.label}
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                    </button>
                    <span className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-primary">
                      {orb.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onMouseEnter={() => setLaunchHover(true)}
            onMouseLeave={() => setLaunchHover(false)}
            onClick={() => goTo("/home")}
            className="text-groovy retro-3d absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-primary bg-white text-2xl transition-transform duration-200 hover:scale-110"
          >
            Launch
          </button>

          {launchHover &&
            [0, 1, 2, 3, 4].map((i) => (
              <Spark
                key={i}
                size={14}
                className="animate-spark-pop absolute left-1/2 top-1/2 pointer-events-none"
                style={
                  {
                    transform: `rotate(${i * 72}deg) translateY(-70px)`,
                    animationDelay: `${i * 80}ms`,
                  } as React.CSSProperties
                }
              />
            ))}
        </div>

        <p className="mt-8 h-6 text-sm font-semibold text-accent-yellow">
          {activePreview ?? "Tap an orb to explore, or hit Launch to begin."}
        </p>
      </div>

      <div
        className={`pointer-events-none fixed inset-0 z-50 bg-bg-offwhite transition-opacity duration-500 ${
          transitioning ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
