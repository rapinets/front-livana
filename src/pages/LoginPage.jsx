import { LoginForm } from "@/features/auth";

function LoginPage() {
  const loginFormWrapper =
    "max-w-[14.125rem] mx-auto py-[1.25rem] sm:py-[2.5rem] md:py-[3.75rem] lg:py-[4.375rem]";
  const loginFormTitle =
    "text-black font-bold text-(--headline-four) mb-[1.75rem]";

  return (
    <div className="login__container">
      <div className={loginFormWrapper}>
        <h1 className={loginFormTitle}>Welcome back!</h1>
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
