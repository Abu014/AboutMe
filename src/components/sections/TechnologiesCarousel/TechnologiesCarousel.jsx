import styles from "../TechnologiesCarousel/TechnologiesCarousel.module.css";
import {
  MdOutlineMiscellaneousServices,
  MdEvent,
  MdOutlineHealthAndSafety,
  MdOutlineRealEstateAgent,
  MdOutlineWorkspacePremium,
} from "react-icons/md";
import { AiOutlineProduct } from "react-icons/ai";

const TopicsCarousel = () => {
  const topics = [
    {
      title: "Услуги",
      description:
        "Ремонт техники, юридические услуги, курсы, репетиторство, доставка",
      icon: <MdOutlineMiscellaneousServices />,
    },
    {
      title: "Товары",
      description: "Одежда, обувь, аксессуары, украшения, техника",
      icon: <AiOutlineProduct />,
    },
    {
      title: "Ивенты",
      description: "Конференции, вебинары, концерты, марафоны",
      icon: <MdEvent />,
    },
    {
      title: "Здоровье",
      description: "Онлайн-тренировки, SPA-программы, косметология",
      icon: <MdOutlineHealthAndSafety />,
    },
    {
      title: "Недвижимость",
      description: "Аренда квартир, продажа домов, экскурсионные туры",
      icon: <MdOutlineRealEstateAgent />,
    },
    {
      title: "Портфолио",
      description:
        "Портфолио дизайнера, сайт фотографа, визитка фрилансера, персональный блог",
      icon: <MdOutlineWorkspacePremium />,
    },
  ];

  return (
    <section className={styles.carouselSection} id="technologies">
      <div className={styles.container}>
        <p className={styles.title}>
          Разработка веб-сайтов для любой сферы бизнеса
        </p>
        <div className={styles.gradientLeft}></div>
        <div className={styles.gradientRight}></div>

        <div className={styles.scrollContainer}>
          {[...topics, ...topics, ...topics].map((topic, index) => (
            <div key={`${topic.title}-${index}`} className={styles.topicItem}>
              <div className={styles.topicIcon}>{topic.icon}</div>
              <div className={styles.topicContent}>
                <h3 className={styles.topicTitle}>{topic.title}</h3>
                <p className={styles.topicDescription}>{topic.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopicsCarousel;
