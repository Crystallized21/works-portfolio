import styles from "./HeaderText.module.css";

export default function HeaderText() {
  return (
    <div className="mb-8">
      <h1 className={`${styles.titleLogo} ${styles.textContent}`}>
        crystallized.
      </h1>
    </div>
  );
}
