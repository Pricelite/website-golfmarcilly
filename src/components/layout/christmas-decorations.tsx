import { useSyncExternalStore, type CSSProperties } from "react";

import styles from "./christmas-decorations.module.css";

const parisMonth = new Intl.DateTimeFormat("en-US", {
  month: "numeric",
  timeZone: "Europe/Paris",
});

function isDecemberInParis() {
  return parisMonth.format(new Date()) === "12";
}

function subscribeToDate(listener: () => void) {
  const timer = window.setInterval(listener, 15_000);
  document.addEventListener("visibilitychange", listener);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", listener);
  };
}

function getServerSnapshot() {
  return false;
}

export function useChristmasSeason() {
  return useSyncExternalStore(subscribeToDate, isDecemberInParis, getServerSnapshot);
}

const flakes = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  style: {
    "--snow-left": `${(index * 37) % 97 + 1}%`,
    "--snow-size": `${3 + index % 4}px`,
    "--snow-duration": `${13 + index % 9}s`,
    "--snow-delay": `-${(index * 7) % 13}s`,
  } as CSSProperties,
}));

export function ChristmasSnow() {
  return (
    <div aria-hidden="true" className={styles.snow}>
      {flakes.map(({ id, style }) => <span key={id} style={style} />)}
    </div>
  );
}
