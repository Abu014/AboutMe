import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Bs1Circle, Bs2Circle, Bs4Circle, Bs3Circle } from "react-icons/bs";
import "./Skils.css";
const items = [
  {
    titel: "Одностраничные приложения (SPA)",
    description:
      "Современные быстрые веб-приложения, которые работают без перезагрузки страниц. Идеально для сервисов, личных кабинетов и интерактивных платформ.",
    extra: {
      benefits: [
        "Мгновенная загрузка и плавная работа",
        "Удобный функционал для пользователей",
        "Работает как приложение",
        "Можно масштабировать и добавлять модули",
      ],

      price: "от 12 000 ₽",
      time: "от 5 дней",
      button: "Обсудить проект",
    },
  },
  {
    titel: "Лендинги",
    description:
      "Подходят для быстрого привлечения клиентов и выполнения конкретного целевого действия (покупка, заявка, регистрация). Мощный инструмент для маркетинга, повышающий конверсию за счет минимизации отвлекающих факторов.",
    extra: {
      benefits: [
        "Продающий современный дизайн",
        "Высокая конверсия",
        "Адаптивная мобильная версия",
        "SEO-оптимизация",
      ],

      price: "от 5 000 ₽",
      time: "3-5 дней",
      button: "Заказать лендинг",
    },
  },
  {
    titel: "Бизнес-сайты",
    description:
      "Помогает показать все услуги, кейсы и достижения, формирует доверие и привлекает клиентов. Мы продумываем структуру, дизайн и контент под цели вашего бизнеса, чтобы сайт работал на рост компании.",
    extra: {
      benefits: [
        "Продуманная структура",
        "Современный дизайн",
        "Контент под цели бизнеса",
        "Работает на рост компании",
      ],

      price: "от 7 000 ₽",
      time: "3-5 дней",
      button: "Заказать бизнес-сайт",
    },
  },

  {
    titel: "Сайты-портфолио",
    description:
      "Компактный сайт, который рассказывает о ваших услугах, формирует доверие клиентов. Помогает выделиться среди конкурентов, показать работы, навыки и опыт.",
    extra: {
      benefits: [
        "Красивая презентация работ",
        "Современная анимация",
        "Лёгкое управление контентом",
        "Повышение доверия и статуса",
      ],

      price: "от 3 000 ₽",
      time: "2–3 дня",
      button: "Заказать портфолио",
    },
  },
];

export default function Skills() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => () => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const extra = openIndex !== null ? items[openIndex]?.extra : null;

  return (
    <section className="skills-section" id="skills">
      <div className="skills-wrapper" id="about">
        {/* Левая часть - аккордеон */}
        <div className="skills-left">
          <div className="skills-header">
            <h2 className="section-title">Наши услуги</h2>
          </div>

          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`skill-section ${
                  isOpen ? "skill-section--active" : ""
                }`}
              >
                <button
                  className={`skill-title ${
                    isOpen ? "skill-title--active" : ""
                  }`}
                  onClick={handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className="skill-title-text">{item.titel}</span>
                  <span className="skill-title-icon">
                    {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </button>

                {isOpen && (
                  <p className="skill-description">{item.description}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Правая часть - детали */}
        <div className="skills-right">
          <div className="skills-right-content">
            {extra ? (
              <div className="skills-extra-card">
                <h3 className="extra-card-title">Что вы получите:</h3>

                <ul className="benefits-list">
                  {extra.benefits.map((b, i) => (
                    <li key={i} className="benefits-item">
                      <span className="benefits-check">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="price-time-section">
                  <div className="price-item">
                    <strong className="price-label">Стоимость:</strong>
                    <span className="price-value">{extra.price}</span>
                  </div>
                  <div className="price-item">
                    <strong className="price-label">Сроки:</strong>
                    <span className="time-value">{extra.time}</span>
                  </div>
                </div>

                <button className="skills-extra-btn">{extra.button}</button>
              </div>
            ) : (
              <div className="skills-placeholder">
                <div className="placeholder-content">
                  <ul className="placeholder-features">
                    <li>
                      <span>01</span>
                      Индивидуальные решения
                    </li>
                    <li>
                      <span>02</span>Профессиональный подход
                    </li>
                    <li>
                      <span>03</span>
                      Прозрачные сроки и стоимость
                    </li>
                    <li>
                      <span>04</span>
                      Гарантия качества и поддержка
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
