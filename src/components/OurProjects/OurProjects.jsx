import { useContext, useEffect, useState } from "react";
import s from "./OurProjects.module.css";
import { MyContext } from "../../Context";
import { Link } from "react-router-dom";

const OurProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { isAdmin, categoriesData, getCategoriesData, deleteCategoriesData } =
    useContext(MyContext);

  useEffect(() => {
    getCategoriesData();
  }, []);

  const activeData = categoriesData.find(
    (cat) => cat.category === activeCategory
  );

  return (
    <section className={s.ourProjects}>
      <h3 className={s.subtitle}>Our projects</h3>
      <h2 className={s.title}>
        Presenting My Design Portfolio and Case Studies
      </h2>

      <div className={s.block_one}>
        {categoriesData.map((cat) => (
          <button
            key={cat.id}
            className={`${s.btn} ${
              activeCategory === cat.category ? s.active : ""
            }`}
            onClick={() => setActiveCategory(cat.category)}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className={s.block_two}>
        {activeData?.images.map((item, i) => (
          <div key={i} className={s.card}>
            <img src={item.src} alt="project" />
            {isAdmin && (
              <>
                <button
                  className={s.btn}
                  onClick={() => deleteCategoriesData(activeData.id)}
                >
                  Delete
                </button>
                <Link className={s.btn} to={`/Change/${i}`}>
                  Change
                </Link>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProjects;
