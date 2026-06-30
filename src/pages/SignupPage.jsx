import { SignupForm } from "@/features/auth";

function SignupPage() {
  const formWrapper =
    "max-w-[14.125rem] mx-auto py-[1.25rem] sm:py-[2.5rem] md:py-[3.75rem] lg:py-[4.375rem]";
  const formTitle = "text-black font-bold text-(--headline-four) mb-[1.75rem]";

  return (
    <div className="signup__container">
      <div className={formWrapper}>
        <h1 className={formTitle}>Create account</h1>
        <SignupForm />
      </div>
    </div>
  );
}

export default SignupPage;
