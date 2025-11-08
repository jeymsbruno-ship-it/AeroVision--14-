import CountUp from "react-countup";
import s from "./OurMilestones.module.css";

const OurMilestones = () => {
  const OurMilestonesData = [
    {
      id: 1,
      subject: 8300,
      symbol: "+",
      text: "Figma ipsum component variant main layer. Hand.",
    },
    {
      id: 2,
      subject: 100,
      symbol: "%",
      text: "Figma ipsum component variant main layer. Union.",
    },
    {
      id: 3,
      subject: 3.5,
      symbol: "K",
      text: "Figma ipsum component variant main layer.",
    },
    {
      id: 4,
      subject: 240,
      symbol: "+",
      text: "Figma ipsum component variant main layer.",
    },
  ];

  return (
    <section className={s.ourMilestones}>
      <div className={s.container}>
        <h3 className={s.subtitle}>Our Milestones</h3>
        <h2 className={s.title}>
          What sets our studio apart for your projects?
        </h2>

        <div className={s.block}>
          {OurMilestonesData.map((our) => (
            <div key={our.id} className={s.milestonesCount}>
              <h2 className={s.subject}>
                <CountUp
                  end={our.subject}
                  enableScrollSpy={true}
                  decimals={our.id === 3 ? 1 : 0}
                />
                {our.symbol}
              </h2>
              <p className={s.text}>{our.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMilestones;
