import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

import logo from "../../images/logo.png";
import whatsapp from "../../images/whatsapp.png";
import telegram from "../../images/telegram.svg";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.header__inner}>
          <img src={logo} alt="leadconveer" className={styles.logo} />
          <div
            className={`${styles.burger} ${isOpen ? styles.open : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <nav className={`${styles.menu} ${isOpen ? styles.menuOpen : ""}`}>
            <ul className={styles.menu__list}>
              <li className={styles.menu__item}>
                <Link to="/how">Как это работает</Link>
              </li>
              <li className={styles.menu__item}>
                <Link to="/price">Цена</Link>
              </li>
              <li className={styles.menu__item}>
                <Link to="/reviews">Отзывы</Link>
              </li>
              <li className={styles.menu__item}>
                <Link to="/contacts">Контакты</Link>
              </li>
            </ul>
          </nav>

          <div className={styles.contacts}>
            <Link>
              <img src={whatsapp} alt="whatsapp" className="whatsapp" />
            </Link>
            <Link>
              <img src={telegram} alt="telegram" className="telegram" />
            </Link>
            <a href="tel:+74951183282" className={styles.tel}>
              +7 495 118-32-82
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
