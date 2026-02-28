// components/sections/Contact/Contact.jsx
import { FaTelegram, FaWhatsapp } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const TELEGRAM_USERNAME = "ваш_username"; // Замените на ваш username
  const WHATSAPP_NUMBER = "79991234567"; // Ваш номер WhatsApp (без +)

  const contactMethods = [
    {
      icon: <FaTelegram fontSize={40} />,
      link: `https://t.me/${TELEGRAM_USERNAME}`,
      buttonText: "Написать в Telegram",
      color: "#0088cc",
    },
    {
      icon: <FaWhatsapp fontSize={40} />,
      link: `https://wa.me/${WHATSAPP_NUMBER}`,
      buttonText: "Написать в WhatsApp",
      color: "#25D366",
    },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Заголовок секции */}
        <div className="contact-header">
          <h2 className="contact-title">Контакты</h2>
          <p className="contact-subtitle">
            Выберите удобный способ связи, для обсуждения задач,<br></br> сроков
            и формата сотрудничества.
          </p>
        </div>

        {/* Основной контент по центру */}
        <div className="contact-center-content">
          {/* Способы связи */}
          <div className="contact-methods">
            <div className="methods-grid">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="method-card"
                  style={{ "--method-color": method.color }}
                >
                  <div className="method-icon">{method.icon}</div>
                  <div className="method-button">{method.buttonText}</div>
                </a>
              ))}
            </div>
          </div>

          {/* Контактная информация */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
