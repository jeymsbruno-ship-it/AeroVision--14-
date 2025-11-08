import s from "./Change.module.css";
import { useContext, useEffect } from "react";
import { MyContext } from "../../Context";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const Change = () => {
  const { id } = useParams();
  const { changeCategoriesData, categoriesDataId, getCategoriesDataById } =
    useContext(MyContext);
  const { register, handleSubmit, setValue } = useForm();

  const onSubmit = (data) => {
    const changeUser = {
      category: data.category,
      images: [{ src: data.src }],
    };

    changeCategoriesData(changeUser, id);

    toast.success("You have changed user.");
  };

  useEffect(() => {
    getCategoriesDataById(id);
  }, []);

  setValue("category", categoriesDataId.category);
  setValue("src", categoriesDataId.images?.[0].src);

  return (
    <form className={s.change} onSubmit={handleSubmit(onSubmit)}>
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
        Change
      </button>
    </form>
  );
};

export default Change;
