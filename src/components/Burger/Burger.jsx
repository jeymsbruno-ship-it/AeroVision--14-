import { Link, NavLink } from "react-router-dom";
import s from "./Burger.module.css";
import { useContext } from "react";
import { MyContext } from "../../Context";

const Burger = () => {
  const { isBurger, switchBurger } = useContext(MyContext);

  return (
    <div className={`${s.burger} ${isBurger ? s.active : ""}`}>
      <div className={s.container}>
        <img
          className={s.close}
          src="/close.png"
          alt="close"
          onClick={switchBurger}
        />

        <NavLink
          className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
          to={"/"}
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
          to={"/AboutMe"}
        >
          About Me
        </NavLink>
        <NavLink
          className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
          to={"/Services"}
        >
          Services
        </NavLink>
        <NavLink
          className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
          to={"/Blog"}
        >
          Blog
        </NavLink>
        <NavLink
          className={({ isActive }) => `${s.link} ${isActive ? s.active : ""}`}
          to={"/ContactMe"}
        >
          Contact Me
        </NavLink>

        <Link className={s.btn} to={"/Admin"}>
          Admin
        </Link>
      </div>
    </div>
  );
};

export default Burger;
