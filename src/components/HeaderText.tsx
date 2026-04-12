import styles from "./HeaderText.module.css";
import Link from "next/link";

export default function HeaderText() {
  return (
    <div className="mb-8 text-xs">
      <Link href="/">
        <h1 className={`${styles.titleLogo} ${styles.textContent}`}>
          crystallized.
        </h1>
      </Link>
    </div>
  );
}
