import { useSignup } from "../model/useSignup";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  frontSecondRoutes,
  frontMainRoutes,
} from "@/shared/config/routes/frontRoutes";

export function SignupForm() {
  const { signup, isLoading, error } = useSignup();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      // simple client-side validation
      alert("Passwords do not match");
      return;
    }

    try {
      const result = await signup({ name, email, password });

      if (result.user) {
        navigate(frontMainRoutes.pages.HomePage.navigationPath);
      }
    } catch (err) {
      console.error("Signup error:", err);
    }
  };

  const formGroup = "mb-[0.5rem]";
  const label = "text-black font-medium mb-[0.375rem]";
  const input =
    "w-full p-[0.6255rem] rounded-[0.1875rem] bg-[#F1F1F1] placeholder:text-[--gray-1]";
  const errorClass = "text-red-500 font-medium mb-[0.5rem]";
  const buttonClass =
    "w-full py-[0.625rem] mt-[0.5rem] bg-(--green-1) text-white rounded-[2.125rem] py-2 text-center transition-all duration-300 hover:bg-[#60C5FC] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  return (
    <form onSubmit={onSubmit}>
      <div className={formGroup}>
        <label className={label} htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          name="name"
          className={input}
        />
      </div>
      <div className={formGroup}>
        <label className={label} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          name="email"
          className={input}
        />
      </div>
      <div className={formGroup}>
        <label className={label} htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
          className={input}
        />
      </div>
      <div className={formGroup}>
        <label className={label} htmlFor="confirm">
          Confirm Password
        </label>
        <input
          id="confirm"
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className={input}
        />
      </div>
      <div>
        {error && (
          <div className={errorClass}>
            <ul>
              {error.data?.errors?.map((err, idx) => (
                <li key={idx} className="list-disc">
                  {err}
                </li>
              )) || "An error occurred. Please try again."}
            </ul>
          </div>
        )}
        <button className={buttonClass} type="submit" disabled={isLoading}>
          Sign up
        </button>
      </div>
      <div className="mt-2 text-center text-sm">
        <span>Already have an account? </span>
        <Link
          to={frontSecondRoutes.pages.LoginPage.navigationPath}
          className="text-(--dark-primary) hover:underline"
        >
          Login
        </Link>
      </div>
    </form>
  );
}
