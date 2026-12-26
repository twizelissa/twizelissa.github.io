"use client";

import { useEffect, useState } from "react";

export function LiveClockBadge() {
  const [timeStr, setTimeStr] = useState<string>("UTC+2");

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Kigali",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setTimeStr(`${fmt.format(new Date())} CAT`);
      } catch {
        setTimeStr("UTC+2");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="availability-pill" aria-label="Availability and Kigali local time">
      <span className="pulse-wrap" aria-hidden="true">
        <span className="pulse-ring" />
        <span className="pulse-core" />
      </span>
      <span className="availability-text">Available immediately</span>
      <span className="availability-sep" aria-hidden="true">
        /
      </span>
      <span className="availability-clock mono tabular">Kigali · {timeStr}</span>
    </div>
  );
}
