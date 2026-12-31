"use client";

import { useState } from "react";
import CircleArrowButton from "@/components/common/CircleArrowButton";
import { updateTabs } from "@/data/updates";
import useCarousel from "@/lib/useCarousel";
import usePerView from "@/lib/usePerView";
import PostCard from "./PostCard";
import styles from "./LatestUpdatesSection.module.css";
import { useI18n } from "@/i18n/I18nProvider";

/** "Latest Updates / Case Studies / Blogs" tabs, each a post carousel. */
export default function LatestUpdatesSection() {
  const { t } = useI18n();
  const [tabId, setTabId] = useState(updateTabs[0].id);
  const tab = updateTabs.find(({ id }) => id === tabId);
  const perView = usePerView(3, { 640: 1, 1024: 2 });
  const positions = Math.max(tab.posts.length - perView + 1, 1);
  const { index, next, goTo } = useCarousel(positions);

  const selectTab = (id) => {
    setTabId(id);
    goTo(0);
  };

  return (
    <section className={styles.section} aria-label={t("updates.title")}>
      <div className={styles.tabs} role="tablist">
        {updateTabs.map(({ id }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`updates-tab-${id}`}
            aria-selected={id === tabId}
            aria-controls="updates-panel"
            className={`${styles.tab} ${id === tabId ? styles.tabActive : ""}`}
            onClick={() => selectTab(id)}
          >
            {t(`updates.tabs.${id}`)}
          </button>
        ))}
      </div>

      <div className={styles.carousel}>
        <div id="updates-panel" role="tabpanel" aria-labelledby={`updates-tab-${tabId}`} className={styles.viewport}>
          <ul
            key={tabId}
            className={styles.track}
            style={{ transform: `translateX(calc(${-index} * (100% + var(--gap)) / ${perView}))` }}
          >
            {tab.posts.map((post, i) => (
              <li key={post.href} className={styles.slide}>
                <PostCard post={post} inactive={i < index || i >= index + perView} />
              </li>
            ))}
          </ul>
        </div>
        <CircleArrowButton label={t("common.next")} onClick={next} className={styles.next} />
      </div>
    </section>
  );
}
