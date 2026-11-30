"use client";

import { useSyncExternalStore, type CSSProperties } from "react";

import styles from "./christmas-decorations.module.css";

// Midnight in Paris on January 1, 2027.
const christmasEndsAt = Date.parse("2027-01-01T00:00:00+01:00");

function isChristmasSeason() {
  return Date.now() < christmasEndsAt;
}

function subscribeToDate(listener: () => void) {
  let timer: number;
  function scheduleCheck() {
    const remaining = christmasEndsAt - Date.now();
    if (remaining > 0) {
      timer = window.setTimeout(checkDate, Math.min(remaining, 15_000));
    }
  }

  function checkDate() {
    window.clearTimeout(timer);
    listener();
    scheduleCheck();
  }

  scheduleCheck();
  document.addEventListener("visibilitychange", checkDate);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", checkDate);
  };
}

function getServerSnapshot() {
  return false;
}

export function useChristmasSeason() {
  return useSyncExternalStore(subscribeToDate, isChristmasSeason, getServerSnapshot);
}

const flakes = Array.from({ length: 54 }, (_, index) => ({
  id: index,
  style: {
    "--snow-left": `${(index * 37) % 97 + 1}%`,
    "--snow-size": `${3 + index % 6}px`,
    "--snow-duration": `${10 + (index * 7) % 15}s`,
    "--snow-drift": `${index % 2 ? 34 + index % 25 : -34 - index % 25}px`,
    "--snow-delay": `-${(index * 7) % 23}s`,
  } as CSSProperties,
}));

export function ChristmasSnow() {
  const christmasSeason = useChristmasSeason();
  if (!christmasSeason) return null;

  return (
    <div aria-hidden="true" className={styles.snow}>
      {flakes.map(({ id, style }) => <span key={id} style={style} />)}
      <div className={styles.snowbank} />
      <div className={styles.tree} />
      <div className={styles.gifts}>
        <div className={styles.gift} />
        <div className={styles.gift} />
        <div className={styles.gift} />
      </div>
      <div className={styles.walkingSanta}>
        <div className={`${styles.santaPose} ${styles.santaWalkGift}`} />
        <div className={`${styles.santaPose} ${styles.santaStandGift}`} />
        <div className={`${styles.santaPose} ${styles.santaWalkEmpty}`} />
        <div className={`${styles.santaPose} ${styles.santaStandEmpty}`} />
      </div>
      <div className={styles.sleigh}>
        <div className={styles.sleighBody} />
        <div className={styles.reindeerLegs} />
        <div className={styles.leadReindeerLegs} />
      </div>
    </div>
  );
}
