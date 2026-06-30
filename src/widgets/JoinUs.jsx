import SignupLink from "@/features/auth/signup/ui/SignupLink";

function JoinUs() {
  return (
    <div className="join-us__container md:pb-18 md:pt-16.75">
      <div className="bg-white flex flex-col items-center justify-between gap-y-18 pt-17 pb-13.5">
        <div className="text-center max-w-140.5">
          <h2 className="text-(length:--headline-one) mb-4">
            Join the club and get the benefits
          </h2>
          <p>
            Sign up for our newsletter and receive exclusive offers on new
            ranges, sales, pop up stores and more
          </p>
        </div>
        <div>
          <SignupLink
            inputClassName={"signup__input_light"}
            btnClassName={"medium-primary-btn"}
          />
        </div>
      </div>
    </div>
  );
}

export default JoinUs;
