// components/sections/Structure/Structure.jsx
import { IoMdPhonePortrait } from "react-icons/io";
import { TbMessageCircle } from "react-icons/tb";
import { FaList, FaRocket } from "react-icons/fa";
import "./Structure.css";

const Structure = () => {
  const processSteps = [
    {
      number: "01",
      title: "Свяжитесь со мной",
      description: "Выберите удобный способ связи и напишите",
      icon: <IoMdPhonePortrait />,
    },
    {
      number: "02",
      title: "Обсудим проект",
      description: "Бесплатно проконсультирую и отвечу на вопросы",
      icon: <TbMessageCircle />,
    },
    {
      number: "03",
      title: "Составим план",
      description: "Определим сроки, бюджет и технические детали",
      icon: <FaList />,
    },
    {
      number: "04",
      title: "Начнём работу",
      description: "Приступим к реализации вашего проекта",
      icon: <FaRocket />,
    },
  ];

  return (
    <section className="structure-section" id="structure">
      <div className="structure-container">
        {/* Заголовок секции */}
        <div className="structure-header">
          <h2 className="structure-title">Как мы работаем</h2>
          <p className="structure-subtitle">
            Прозрачный процесс от первой консультации до реализации проекта
          </p>
        </div>

        {/* 4 горизонтальные карточки */}
        <div className="structure-cards">
          {processSteps.map((step, index) => (
            <div key={index} className="structure-card">
              <div className="card-header">
                <div className="card-number">{step.number}</div>
                <div className="card-icon">{step.icon}</div>
              </div>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-description">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Дополнительная информация */}
        {/* <div className="structure-info">
          <p className="info-text">
            Каждый этап согласовывается с вами. Вы всегда в курсе прогресса и
            можете вносить корректировки на любом этапе работы.
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default Structure;
