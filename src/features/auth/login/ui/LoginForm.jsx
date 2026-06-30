import { useLogin } from "../model/useLogin";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import {
  frontMainRoutes,
  frontSecondRoutes,
} from "@/shared/config/routes/frontRoutes";

export function LoginForm() {
  const { login, isLoading, error } = useLogin();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      console.debug("[LoginForm] Attempting login with email:", email);
      const result = await login({ email, password });
      console.debug("[LoginForm] Login result:", result);
      console.debug("[LoginForm] Result keys:", Object.keys(result || {}));
      console.debug("[LoginForm] Result.user:", result?.user);
      console.debug("[LoginForm] Result.accessToken:", result?.accessToken);

      if (result.user) {
        console.debug("[LoginForm] Login successful, navigating to home");
        navigate(frontMainRoutes.pages.HomePage.navigationPath);
      } else {
        console.warn("[LoginForm] Login result missing user property");
      }
    } catch (err) {
      console.error("[LoginForm] Login error:", err);
      console.error("[LoginForm] Error details:", {
        status: err?.status,
        data: err?.data,
      });
    }
  };

  const loginFormGroup = "mb-[0.5rem]";
  const loginLabel = "text-black font-medium mb-[0.375rem]";
  const loginInput =
    "w-full p-[0.6255rem] rounded-[0.1875rem] bg-[#F1F1F1] placeholder:text-[--gray-1]";
  const loginError = "text-red-500 font-medium mb-[0.5rem]";
  const loginButton =
    "w-full py-[0.625rem] mt-[0.5rem] bg-(--green-1) text-white rounded-[2.125rem] py-2 text-center transition-all duration-300 hover:bg-[#60C5FC] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  return (
    <form onSubmit={onSubmit}>
      <div className={loginFormGroup}>
        <label className={loginLabel} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={loginInput}
        />
      </div>
      <div className={loginFormGroup}>
        <label className={loginLabel} htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={loginInput}
        />
      </div>
      <div>
        {error && (
          <div className={loginError}>
            {error.data?.errors || "An error occurred. Please try again."}
          </div>
        )}
        <button className={loginButton} type="submit" disabled={isLoading}>
          Login
        </button>
      </div>
      <div className="mt-2 text-center text-sm">
        <span>Don’t have an account? </span>
        <Link
          to={frontSecondRoutes.pages.SignupPage.navigationPath}
          className="text-(--dark-primary) hover:underline"
        >
          Sign up
        </Link>
      </div>
    </form>
  );
}
