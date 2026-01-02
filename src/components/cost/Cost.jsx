import Tariff from "./tariff/Tariff";

import styles from "./Cost.module.css";

import tariff_title1 from "../../images/tariff_title1.svg";
import tariff_title2 from "../../images/tariff_title2.svg";
import tariff_title3 from "../../images/tariff_title3.svg";

export default function Cost() {
  return (
    <div className={styles.cost}>
      <div className="container">
        <div className={styles.text}>
          <h2 className={styles.title}>
            Стоимость технологий
            <br /> <span>«Лид Конвейер»</span>
          </h2>
          <p className={styles.paragraph}>
            Оптимальные тарифы и цены на получение готовых Лидов и заявок
            с вашего сайта, без переплаты и абонентской платы
          </p>
        </div>
        <div className={styles.menu}>
          <ul className={styles.menu__list}>
            <li className="menu__item">
              <Tariff
                img={tariff_title1}
                title="50 готовых лидов за"
                title_span="22 500 ₽"
                text="Стартовый пакет для тех, кто хочет купить Лидов со своего сайта и повысить свои продаж"
                variant="light"
              />
            </li>
            <li className="menu__item">
              <Tariff
                img={tariff_title2}
                title="100 готовых лидов за"
                title_span="40 000 ₽"
                text="Оптимальный пакет Лидов для любого отдела продаж и для повышения продаж своих товаров или услуг"
                variant="dark"
              />
            </li>
            <li className="menu__item">
              <Tariff
                img={tariff_title3}
                title="300 готовых лидов за"
                title_span="90 000 ₽"
                text="Максимум целевых Лидов в ближайшее время для вашего бизнеса которые уже завтра могут стать Вашими клиентами!"
                variant="light"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
