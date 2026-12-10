import Link from "next/link";
import styles from "./recentPosts.module.css";

export default function RecentPosts({ posts }) {
  return (
    <div className={styles.recentPosts}>
      <h1>Recent posts</h1>
      {posts.length === 0 ? (
        <p>No posts yet — check back soon!</p>
      ) : (
        posts.map((p) => <PostPreview {...p} key={p.slug} />)
      )}
    </div>
  );
}

function PostPreview({ title, author, slug }) {
  return (
    <p className={styles.post}>
      <Link href={`/posts/${slug}`}>{title}</Link>
      {author && <span className={styles.author}>{` (by ${author})`}</span>}
    </p>
  );
}
