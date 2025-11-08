import { useState } from "react";
import s from "./AboutMe.module.css";

const AboutMe = () => {
  const [activeCategory, setActiveCategory] = useState("Main Skills");

  const aboutMeData = [
    {
      category: "Main Skills",
      items: [
        { desc: "User Experience Design - UI/UX", width: "95%" },
        { desc: "Web & User Interface Design - Development", width: "90%" },
        { desc: "Interaction Design - Animation", width: "84%" },
      ],
    },
    {
      category: "Awards",
      items: [
        { desc: "Interaction Design - Animation", width: "50%" },
        { desc: "User Experience Design - UI/UX", width: "30%" },
        { desc: "Web & User Interface Design - Development", width: "40%" },
      ],
    },
    {
      category: "Education",
      items: [
        { desc: "Web & User Interface Design - Development", width: "60%" },
        { desc: "Interaction Design - Animation", width: "20%" },
        { desc: "User Experience Design - UI/UX", width: "70%" },
      ],
    },
  ];

  const activeData = aboutMeData.find(
    (category) => category.category === activeCategory
  );

  return (
    <section className={s.aboutMe}>
      <img className={s.img} src="/aboutMe.jpg" alt="aboutMe" />

      <div className={s.container}>
        <div className={s.block_one}>
          <h3 className={s.subtitle}>About Me</h3>
          <h2 className={s.title}>
            <span className={s.extra}>20 Year’s Experience</span>
            on Product Design
          </h2>
          <p className={s.text}>
            Hello there! I'm <b>Robert Junior.</b> I specialize in web design
            and development, and I'm deeply passionate and committed to my
            craft. With
            <b>20 years</b> of experience as a professional graphic designer
          </p>
        </div>

        <div className={s.block_two}>
          {aboutMeData.map((category) => (
            <button
              key={category.category}
              className={`${s.btn} ${
                activeCategory === category.category ? s.active : ""
              }`}
              onClick={() => setActiveCategory(category.category)}
            >
              {category.category}
            </button>
          ))}
        </div>

        <div className={s.block_three}>
          {activeData.items.map((item, i) => (
            <div key={i} className={s.box}>
              <p className={s.text}>{item.desc}</p>
              <div className={s.line}>
                <div className={s.lineBlue} style={{ width: item.width }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
