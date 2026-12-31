"use client";

import Image from "next/image";
import styles from "./LatestUpdatesSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

export default function PostCard({ post, inactive = false }) {
  const { t } = useI18n();
  const [year, month, day] = post.date.split("-").map(Number);
  const title = t(`updates.posts.${post.id}`);

  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        <Image src={post.image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 302px" />
      </div>
      <p className={styles.date}>{`${day} ${t(`months.${month}`)} ${year}`}</p>
      <h3 className={styles.title}>{title}</h3>
      <a href={post.href} className={styles.readMore} tabIndex={inactive ? -1 : undefined}>
        {t("common.readMore")}<span className="visually-hidden">: {title}</span>
      </a>
    </article>
  );
}
