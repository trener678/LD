import { Link } from "react-router-dom";

import styles from "./Tariff.module.css";

export default function Tariff({
  img,
  desc_img,
  title,
  title_span,
  text,
  variant,
}) {
  return (
    <div className={`${styles.tariff} ${styles[`tariff__${variant}`]}`}>
      <img src={img} alt={desc_img} className={styles.top} />
      <h3 className={`${styles.title} ${styles[`text__${title}`]}`}>
        {title} <span>{title_span}</span>
      </h3>
      <p className={`${styles.text} ${styles[`text__${variant}`]}`}>{text}</p>
      <div>Пункты...</div>
      <Link to={"#"} className={styles.link}>
        Купить
      </Link>
    </div>
  );
}
