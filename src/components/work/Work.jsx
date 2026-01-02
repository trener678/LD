import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./Work.module.css";
import "swiper/css";
import "swiper/css/pagination";
import "./work.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import swiper1 from "../../images/swiper1.png";
import swiper2 from "../../images/swiper2.png";
import swiper3 from "../../images/swiper3.png";
import swiper4 from "../../images/swiper4.png";
import swiper5 from "../../images/swiper5.png";

export default function Work() {
  return (
    <div className={styles.work}>
      <div className="container">
        <div className="work__inner">
          <Swiper
            slidesPerView="auto"
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 10000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide className={styles.swiper}>
              <div className={styles.containerr}>
                <h2 className={styles.title}>Как это работает?</h2>
                <div className={styles.swiper__container}>
                  <div className="info">
                    <div className={styles.info__num}>
                      <span>01</span>
                      <img src={swiper1} alt="" />
                    </div>
                    <div className={styles.info__title}>
                      Регистрация и добавление проекта в систему
                    </div>
                  </div>
                  <div className="menu">
                    <ol className={styles.menu__list}>
                      <li className={styles.menu__item}>
                        Зарегистрируйтесь в нашем личном кабинете
                      </li>
                      <li className={styles.menu__item}>
                        {`При добавление проекта вам необходимо указать URL (адрес) своего сайта`}
                      </li>
                      <li
                        className={styles.menu__item}
                      >{`Для вашего сайта будет сгенерирован уникальный код, который необходимо установить на свой сайт (в шаблоне сайта, перед тегом </head>)`}</li>
                    </ol>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className={styles.containerr}>
                <h2 className={styles.title}>Как это работает?</h2>
                <div className={styles.swiper__container}>
                  <div className="info">
                    <div className={styles.info__num}>
                      <span>02</span>
                      <img src={swiper2} alt="" />
                    </div>
                    <h3 className={styles.info__title}>
                      Выбор пакета и количества Лидов
                    </h3>
                  </div>
                  <p className={styles.swiper__text}>
                    После добавления проекта в систему, вам необходимо выбрать
                    тот пакет и количество Лидов, которое вам необходимо.
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className={styles.containerr}>
                <h2 className={styles.title}>Как это работает?</h2>
                <div className={styles.swiper__container}>
                  <div className="info">
                    <div className={styles.info__num}>
                      <span>03</span>
                      <img src={swiper3} alt="" />
                    </div>
                    <h3 className={styles.info__title}>Оплата проекта</h3>
                  </div>
                  <p className={styles.swiper__text}>
                    Оплатить Лидов вы сможете пластиковой картой или безналичным
                    переводом.
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className={styles.containerr}>
                <h2 className={styles.title}>Как это работает?</h2>
                <div className={styles.swiper__container}>
                  <div className="info">
                    <div className={styles.info__num}>
                      <span>04</span>
                      <img src={swiper4} alt="" />
                    </div>
                    <h3 className={styles.info__title}>
                      Получение кода для сайта
                    </h3>
                  </div>
                  <p className={styles.swiper__text}>
                    {`После оплаты, система для вас сгенерирует код, который вам необходимо установить на свой сайт (в шаблоне сайта, перед тегом </head>).`}
                  </p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className={styles.containerr}>
                <h2 className={styles.title}>Как это работает?</h2>
                <div className={styles.swiper__container}>
                  <div className={styles.info}>
                    <div className={styles.info__num}>
                      <span>05</span>
                      <img src={swiper5} alt="" />
                    </div>
                    <h3 className={styles.info__title}>
                      Начало получения Лидов
                    </h3>
                  </div>
                  <p className={styles.swiper__text}>
                    {`В зависимости от вашей тематики (услуги или товара), 
а также объёма вашего трафика сайта система будет добавлять в личном кабинете контакты потенциальных клиентов, заинтересованных в вашей услуги и из вашего региона.`}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
