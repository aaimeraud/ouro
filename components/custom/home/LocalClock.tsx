"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Paris",
});

/** Re-renders every 15 seconds; the minute display never lags by more than that. */
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

const getTime = () => format.format(new Date());

/** Paris time, rendered on the client only so the server never ships a stale hour. */
export default function LocalClock() {
  const time = useSyncExternalStore(subscribe, getTime, () => "--:--");
  return <time className="tabular-nums">{time}</time>;
}
