import "./Hero.css";
import CardSwap, { Card } from "../../ui/ReactBits/CardSwap/CardSwap";
import { CiIndent } from "react-icons/ci";
import { FaBoltLightning } from "react-icons/fa6";
import { FiTarget } from "react-icons/fi";
import { MdOutlinePalette } from "react-icons/md";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Создание современного сайта</h1>
          <p>
            Эффективные решения индивидуально под ваши задачи - от создания
            одностраничных лендингов и сайтов-визиток, до разработки
            корпоративных сайтов и SPA-приложений.
          </p>
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">
                <FiTarget />
              </span>
              <span className="feature-text">Функциональность</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">
                <FaBoltLightning />
              </span>
              <span className="feature-text">Скорость</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">
                <MdOutlinePalette />
              </span>
              <span className="feature-text">Дизайн</span>
            </div>
          </div>
          <div className="social-container">
            <button className="hero-contact-btn">Обсудить проект</button>
          </div>
        </div>

        <div style={{ height: "600px", position: "relative" }}>
          <CardSwap
            cardDistance={60}
            verticalDistance={70}
            delay={5000}
            pauseOnHover={false}
            width={700}
            height={500}
          >
            <Card>
              <div className="card-title">
                <CiIndent className="icon-card" />
                <h3>Лендинги</h3>
              </div>

              <img
                className="card-image"
                src="/image/landing.png"
                alt="Лендинг"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              ></img>
            </Card>
            <Card>
              <div className="card-title">
                <CiIndent className="icon-card" />
                <h3>SPA-приложение</h3>
              </div>
              <img
                className="card-image"
                src="/image/spa.png"
                alt="SPA приложение"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              ></img>
            </Card>
            <Card>
              <div className="card-title">
                <CiIndent className="icon-card" />
                <h3 className="card-title">
                  Сайты-визитки, корпоративные сайты
                </h3>
              </div>
              <img
                className="card-image"
                src="/image/Businesscard.webp"
                alt="SPA приложение"
                style={{
                  width: "100%",
                  height: "370px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              ></img>
            </Card>
          </CardSwap>
        </div>
      </div>
    </section>
  );
}

export default Hero;
