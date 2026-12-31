"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { hero } from "@/data/home";
import StatCounter from "./StatCounter";
import styles from "./Hero.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function Hero() {
  const { t } = useI18n();
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  };

  return (
    <section className={styles.hero} aria-label={t("hero.label")}>
      <video
        ref={videoRef}
        className={styles.video}
        src={hero.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <h1 className={styles.title}>
          <em>{hero.title}</em>
        </h1>
        <ul className={styles.stats}>
          {hero.stats.map((stat) => (
            <li key={stat.id} className={styles.stat}>
              <StatCounter value={stat.value} suffix={stat.suffix} className={styles.number} />
              <span className={styles.label}>{t(`hero.stats.${stat.id}`)}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className={styles.mute}
        onClick={toggleMute}
        aria-label={t("hero.toggleMute")}
        aria-pressed={!muted}
      >
        <Image
          src={muted ? "/icons/volume-on.svg" : "/icons/volume-off.svg"}
          alt={t(muted ? "hero.mute" : "hero.unmute")}
          width={48}
          height={50}
        />
      </button>
    </section>
  );
}
