import { useForm } from "react-hook-form";
import s from "./Create.module.css";
import { toast } from "react-toastify";
import { useContext } from "react";
import { MyContext } from "../../Context";

const Create = () => {
  const { createCategoriesData } = useContext(MyContext);
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const newUser = {
      category: data.category,
      images: [{ src: data.src }],
    };

    createCategoriesData(newUser);

    toast.success("You have created user.");
  };

  return (
    <form className={s.create} onSubmit={handleSubmit(onSubmit)}>
      <input
        className={s.inp}
        type="text"
        placeholder="category"
        {...register("category")}
      />
      <input
        className={s.inp}
        type="url"
        placeholder="src"
        {...register("src")}
      />
      <button className={s.btn} type="submit">
        Create
      </button>
    </form>
  );
};

export default Create;
