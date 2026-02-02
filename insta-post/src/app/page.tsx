import Image from "next/image";
import styles from "./page.module.css";

function IconHeart() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={styles.icon}
    >
      <path
        d="M12 21s-7.2-4.548-9.75-8.925C.748 8.9 2.71 4.5 6.712 4.5 9 4.5 10.62 6.17 12 7.83 13.38 6.17 15 4.5 17.288 4.5c4.002 0 5.964 4.4 3.462 7.575C19.2 16.452 12 21 12 21Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

function IconComment() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={styles.icon}
    >
      <path
        d="M20.657 17.657a.99.99 0 0 0-.21 1.089l.998 2.495-2.496-.998a.99.99 0 0 0-1.089.21 8.965 8.965 0 0 1-5.86 2.047A9.003 9.003 0 0 1 3 13.5c0-4.968 4.031-9 9-9s9 4.032 9 9a8.96 8.96 0 0 1-2.343 5.657Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconShare() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={styles.icon}
    >
      <path
        d="M22 3 9.218 10.083a1 1 0 0 0 .134 1.82L13.5 13l3.094 4.148a1 1 0 0 0 1.799-.213L22 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M22 3 10.343 15.657a1 1 0 0 1-.708.293H6.5L3 21l1.5-6.135-2-2.865h4.135a1 1 0 0 1 .708.293L22 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBookmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={styles.icon}
    >
      <path
        d="M6 3h12a1 1 0 0 1 1 1v17l-7-3-7 3V4a1 1 0 0 1 1-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const postDetails = {
  username: "wander.with.lena",
  name: "Lena Marquez",
  location: "Cinque Terre, Italy",
  likes: "2,184",
  timeAgo: "3 hours ago",
  caption:
    "Fell in love with the way the sun melts into the Ligurian Sea. Golden hour painted the cliffs in pure magic.",
  tags: ["#italy", "#cinqueterre", "#goldenhour", "#traveljournal"],
  commentsCount: 18,
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.post}>
        <header className={styles.header}>
          <div className={styles.author}>
            <div className={styles.avatar} aria-hidden="true">
              LM
            </div>
            <div className={styles.authorMeta}>
              <span className={styles.username}>{postDetails.username}</span>
              <span className={styles.location}>{postDetails.location}</span>
            </div>
          </div>
          <button className={styles.moreButton} aria-label="More options">
            <span />
            <span />
            <span />
          </button>
        </header>
        <div className={styles.media}>
          <Image
            src="/post-photo.svg"
            alt="Golden hour over the Italian coastline"
            fill
            sizes="(max-width: 768px) 90vw, 480px"
            priority
          />
          <div className={styles.mediaBadge}>Summer Glow</div>
        </div>
        <div className={styles.actions}>
          <div className={styles.actionGroup}>
            <button className={styles.iconButton} aria-label="Like">
              <IconHeart />
            </button>
            <button className={styles.iconButton} aria-label="Comment">
              <IconComment />
            </button>
            <button className={styles.iconButton} aria-label="Share">
              <IconShare />
            </button>
          </div>
          <button className={styles.iconButton} aria-label="Save">
            <IconBookmark />
          </button>
        </div>
        <div className={styles.likes}>
          Liked by <strong>studio.milo</strong>, <strong>coastline.stories</strong>{" "}
          and <strong>{postDetails.likes} others</strong>
        </div>
        <div className={styles.caption}>
          <span className={styles.username}>{postDetails.username}</span>{" "}
          {postDetails.caption}
        </div>
        <div className={styles.tags}>
          {postDetails.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <button className={styles.comments} aria-label="View comments">
          View all {postDetails.commentsCount} comments
        </button>
        <time className={styles.timestamp} dateTime="2024-07-12T12:00:00Z">
          {postDetails.timeAgo}
        </time>
        <form className={styles.commentForm}>
          <input
            className={styles.commentInput}
            type="text"
            placeholder="Add a comment..."
            aria-label="Add a comment"
          />
          <button type="submit" className={styles.postButton}>
            Post
          </button>
        </form>
      </main>
    </div>
  );
}
