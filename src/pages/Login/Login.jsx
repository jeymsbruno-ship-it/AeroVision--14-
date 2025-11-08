import s from "./Login.module.css";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useContext } from "react";
import { MyContext } from "../../Context";
import { Link } from "react-router-dom";

const Login = () => {
  const { isAdmin, openAdmin, closeAdmin } = useContext(MyContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (data.name === "admin" && data.password === "admin77") {
      openAdmin();
      toast.success("You have successfully logged in.");
    } else {
      closeAdmin();
      toast.error("Error, can't be logged in.");
    }
  };

  return (
    <section className={s.login}>
      {isAdmin ? (
        <form className={s.form}>
          <h2 className={s.title}>You have logged into your account.</h2>
          <button className={s.btn} onClick={closeAdmin}>
            Exit
          </button>
          <Link className={s.btn} to={"/Create"}>
            Create
          </Link>
        </form>
      ) : (
        <form className={s.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            className={`${s.inp} ${errors.name ? s.error : ""}`}
            type="text"
            placeholder="Login"
            {...register("name", { required: true })}
          />
          <input
            className={`${s.inp} ${errors.password ? s.error : ""}`}
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />
          <button className={s.btn} type="submit">
            Login
          </button>
        </form>
      )}
    </section>
  );
};

export default Login;
