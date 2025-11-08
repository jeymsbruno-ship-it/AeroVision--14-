import { Link, NavLink } from "react-router-dom";
import s from "./Nav.module.css";
import Burger from "../Burger/Burger";
import { useContext } from "react";
import { MyContext } from "../../Context";

const Nav = () => {
  const { switchBurger } = useContext(MyContext);

  return (
    <nav className={s.nav}>
      <Link className={s.logo} to={"/"}>
        <img className={s.img} src="/logo.svg" alt="logo" />
        <h4 className={s.title}>AeroVision</h4>
      </Link>

      <div className={s.block}>
        <div className={s.links}>
          <NavLink
            className={({ isActive }) =>
              `${s.link} ${isActive ? s.active : ""}`
            }
            to={"/"}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${s.link} ${isActive ? s.active : ""}`
            }
            to={"/AboutMe"}
          >
            About Me
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${s.link} ${isActive ? s.active : ""}`
            }
            to={"/Services"}
          >
            Services
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${s.link} ${isActive ? s.active : ""}`
            }
            to={"/Blog"}
          >
            Blog
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${s.link} ${isActive ? s.active : ""}`
            }
            to={"/ContactMe"}
          >
            Contact Me
          </NavLink>
        </div>

        <Link className={s.btn} to={"/Login"}>
          Login
        </Link>
      </div>

      <img
        className={s.burger}
        src="/burger.svg"
        alt="burger"
        onClick={switchBurger}
      />

      <Burger />
    </nav>
  );
};

export default Nav;
