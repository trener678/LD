import styles from "./Package.module.css";

export default function Package({ text }) {
  return (
    <div className={styles.package}>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
