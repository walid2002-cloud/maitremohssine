"use client";

import { useEffect, useState } from "react";
import { getBlackFridayCountdownParts } from "@/lib/blackFriday";

type Props = {
  labels: { days: string; hours: string; minutes: string; seconds: string; ended: string };
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function RemoteBlackFridayCountdown({ labels }: Props) {
  const [parts, setParts] = useState(() => getBlackFridayCountdownParts());

  useEffect(() => {
    const id = window.setInterval(() => setParts(getBlackFridayCountdownParts()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (parts.expired) {
    return (
      <p className="mt-3 text-center text-xs font-semibold text-white/50 sm:text-sm">{labels.ended}</p>
    );
  }

  const cells = [
    { v: parts.days, l: labels.days },
    { v: parts.hours, l: labels.hours },
    { v: parts.minutes, l: labels.minutes },
    { v: parts.seconds, l: labels.seconds },
  ];

  return (
    <div
      className="mt-4 grid grid-cols-4 gap-2 sm:gap-3"
      role="timer"
      aria-live="polite"
      aria-label="Compte à rebours Black Friday"
    >
      {cells.map(({ v, l }) => (
        <div
          key={l}
          className="rounded-xl border border-gold/30 bg-black/50 px-1 py-2 text-center sm:px-2 sm:py-2.5"
        >
          <span className="block text-lg font-black tabular-nums text-gold sm:text-xl">{pad(v)}</span>
          <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-wider text-white/45 sm:text-[10px]">
            {l}
          </span>
        </div>
      ))}
    </div>
  );
}