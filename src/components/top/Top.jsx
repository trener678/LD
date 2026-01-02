import styles from "./Top.module.css";

import money from "../../images/money.png";
import top_img from "../../images/top_img.svg";
import { Link } from "react-router-dom";
import Package from "./packages/Package";

export default function Top() {
  return (
    <div className={styles.top}>
      <div className="container">
        <div className={styles.top__inner}>
          <div className={styles.info}>
            <h1 className={styles.title}>
              <span>Лидогенерация</span> для бизнеса
            </h1>
            <div className={styles.text}>
              <p className={styles.paragraph}>
                Покупайте только целевые лиды по фиксированной цене от 300 ₽
              </p>
              <img src={money} alt="" className={styles.text__img} />
            </div>
            <Link to={"#"} className={styles.link}>
              Выбрать пакет лидов
            </Link>
          </div>
          <img src={top_img} alt="" className={styles.img} />
        </div>
        <div className={styles.packages}>
          <Package text="Лидогенерация в b2b" />
          <Package text="Биржа лидов" />
          <Package text="Сервис по Лидгену" />
          <Package text="Лиды для производства" />
          <Package text="Клиенты для бизнеса" />
        </div>
      </div>
    </div>
  );
}
