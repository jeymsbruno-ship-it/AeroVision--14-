import { useForm } from "react-hook-form";
import s from "./ContactForm.module.css";
import axios from "axios";
import { toast } from "react-toastify";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const sendTelegram = async (data) => {
    const token = "7669470780:AAFYCXJo8zx4NwuD1YLAS7BBJyqXGJPpXGk";
    const chatId = "-1003078021077";
    const urlServer = `https://api.telegram.org/bot${token}/sendMessage`;

    const message = `
Данные пользователя AeroVision
Имя: ${data.name}
Почта: ${data.email}
    `;

    try {
      const response = await axios.post(urlServer, {
        chat_id: chatId,
        text: message,
      });

      if (!response.status) throw new Error("Status is not OK");

      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error(error);
    }
  };

  const onSubmit = async (data) => {
    try {
      await toast.promise(sendTelegram(data), {
        pending: {
          render() {
            return "Send your application...";
          },
        },
        success: {
          render() {
            return "Your application is sent";
          },
        },
        error: {
          render() {
            return "Error, can't be sent";
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className={s.contactForm} onSubmit={handleSubmit(onSubmit)}>
      <div className={s.block_one}>
        <input
          className={`${s.inp} ${errors.name ? s.error : ""}`}
          type="text"
          placeholder="Name*"
          {...register("name", { required: true })}
        />
        <input
          className={`${s.inp} ${errors.email ? s.error : ""}`}
          type="email"
          placeholder="Email Address*"
          {...register("email", { required: true })}
        />
      </div>

      <input className={s.inp} type="text" placeholder="How can we help you?" />

      <textarea
        className={s.textarea}
        placeholder="How can we help you?"
      ></textarea>

      <label className={s.block_two}>
        <input type="checkbox" {...register("checkbox", { required: true })} />

        <p className={`${s.text} ${errors.checkbox ? s.error : ""}`}>
          By submitting, I’m agreed to the
          <a
            className={s.extra}
            target="_blank"
            href="https://min-max-calculator.9elements.com/"
          >
            Terms & Conditions
          </a>
        </p>
      </label>

      <button className={s.btn} type="submit">
        Request Now
      </button>
    </form>
  );
};

export default ContactForm;
