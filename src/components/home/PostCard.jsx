import Image from "next/image";
import styles from "./LatestUpdatesSection.module.css";

export default function PostCard({ post, inactive = false }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        <Image src={post.image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 302px" />
      </div>
      <p className={styles.date}>{post.date}</p>
      <h3 className={styles.title}>{post.title}</h3>
      <a href={post.href} className={styles.readMore} tabIndex={inactive ? -1 : undefined}>
        Read More<span className="visually-hidden">: {post.title}</span>
      </a>
    </article>
  );
}
